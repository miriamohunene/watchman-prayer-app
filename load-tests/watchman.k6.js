import http from "k6/http";
import { check, sleep } from "k6";

const target = (__ENV.TARGET_URL || "http://localhost:3000").replace(/\/$/, "");
const publicTarget = !/^(https?:\/\/)?(localhost|127\.0\.0\.1|0\.0\.0\.0)(:\d+)?$/i.test(target);

if (publicTarget && __ENV.CONFIRM_PUBLIC_LOAD_TEST !== "1") {
  throw new Error(
    "Refusing to send load to a public target. Set CONFIRM_PUBLIC_LOAD_TEST=1 only after approval, rate-limit coordination, and a maintenance window."
  );
}

const profiles = {
  smoke: {
    stages: [
      { duration: "30s", target: 1 },
      { duration: "60s", target: 3 },
      { duration: "30s", target: 0 },
    ],
  },
  beta: {
    stages: [
      { duration: "60s", target: 5 },
      { duration: "180s", target: 15 },
      { duration: "60s", target: 0 },
    ],
  },
  capacity: {
    stages: [
      { duration: "120s", target: 10 },
      { duration: "300s", target: 25 },
      { duration: "120s", target: 0 },
    ],
  },
};

const profile = profiles[__ENV.TEST_PROFILE || "smoke"] || profiles.smoke;

export const options = {
  stages: profile.stages,
  gracefulRampDown: "30s",
  thresholds: {
    checks: ["rate>0.99"],
    http_req_failed: ["rate<0.01"],
    "http_req_duration{endpoint:html}": ["p(95)<2000"],
    "http_req_duration{endpoint:community}": ["p(95)<2500"],
  },
  // Used by Grafana Cloud k6. Percentages must total 100.
  cloud: {
    distribution: {
      ashburn: { loadZone: "amazon:us:ashburn", percent: 40 },
      dublin: { loadZone: "amazon:ie:dublin", percent: 30 },
      singapore: { loadZone: "amazon:sg:singapore", percent: 30 },
    },
  },
};

export default function () {
  const html = http.get(`${target}/`, {
    tags: { endpoint: "html" },
    timeout: "20s",
  });
  check(html, {
    "homepage returns 2xx": response => response.status >= 200 && response.status < 300,
  });

  const community = http.get(`${target}/api/trpc/community.list`, {
    tags: { endpoint: "community" },
    timeout: "20s",
  });
  check(community, {
    "community API returns 2xx": response => response.status >= 200 && response.status < 300,
    "community API returns JSON": response => String(response.headers["Content-Type"] || "").includes("application/json"),
  });

  // Model a quiet user journey and avoid a tight request loop.
  sleep(1);
}
