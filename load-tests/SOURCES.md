# Load-test references

- Grafana Cloud k6 load zones: https://grafana.com/docs/grafana-cloud/observe-and-act/testing/k6/author-run/use-load-zones/
  - Load zones are configured under `options.cloud.distribution` with a `loadZone` code and integer `percent`; percentages must total 100.
- k6 scenarios: https://grafana.com/docs/k6/latest/using-k6/scenarios/
  - Scenarios model independent workloads and can run in parallel; executors control VU and iteration behavior.
- k6 environment variables: https://grafana.com/docs/k6/latest/using-k6/environment-variables/
  - Script variables are exposed through `__ENV`; `K6_`-prefixed variables configure supported k6 options.
- k6 Cloud CLI: https://grafana.com/docs/k6/latest/using-k6/run-k6-test-script/
  - Authenticate with `k6 cloud login`, then run a cloud test with `k6 cloud run script.js`.
