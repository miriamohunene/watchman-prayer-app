import { useState } from "react";
import { ArrowLeft, HeartHandshake, LoaderCircle, Quote, Send, ShieldCheck, Star } from "lucide-react";
import { Link } from "wouter";
import { toast } from "sonner";
import { useAuth } from "@/_core/hooks/useAuth";
import { trpc } from "@/lib/trpc";

function displayName(name: string | null | undefined) {
  return name?.trim() || "The watchman family";
}

function formatDate(value: Date | string) {
  return new Date(value).toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" });
}

export default function Testimonies() {
  const { user, loading: authLoading, isAuthenticated } = useAuth();
  const utils = trpc.useUtils();
  const community = trpc.community.list.useQuery();
  const [testimonyTitle, setTestimonyTitle] = useState("");
  const [testimonyContent, setTestimonyContent] = useState("");
  const [reviewRating, setReviewRating] = useState(0);
  const [reviewContent, setReviewContent] = useState("");

  const submitTestimony = trpc.community.submitTestimony.useMutation({
    onSuccess: async () => {
      setTestimonyTitle("");
      setTestimonyContent("");
      await utils.community.list.invalidate();
      toast.success("Your testimony has been shared.");
    },
    onError: error => toast.error(error.message),
  });
  const submitReview = trpc.community.submitReview.useMutation({
    onSuccess: async () => {
      setReviewRating(0);
      setReviewContent("");
      await utils.community.list.invalidate();
      toast.success("Thank you for reviewing The watchman.");
    },
    onError: error => toast.error(error.message),
  });

  const submitTestimonyForm = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!isAuthenticated) return;
    submitTestimony.mutate({ title: testimonyTitle, content: testimonyContent });
  };
  const submitReviewForm = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!isAuthenticated || !reviewRating) {
      toast.error("Choose a star rating before sharing your review.");
      return;
    }
    submitReview.mutate({ rating: reviewRating, content: reviewContent });
  };

  return (
    <main className="community-page">
      <header className="community-header">
        <Link href="/" className="community-back"><ArrowLeft size={18} /> Back to The watchman</Link>
        <div className="community-mark"><img className="brand-seal" src="/icons/watchman-512.png" alt="" /><span><strong>The watchman</strong><small>Prayer in the night</small></span></div>
      </header>

      <section className="community-hero">
        <p className="overline">A table of remembrance</p>
        <h1>Testimonies<br /><span>& reviews</span></h1>
        <p>Tell the story of what God is doing in your life, or help another believer find a quiet place to pray.</p>
        <div className="community-trust"><ShieldCheck size={17} /><span>Shared by The watchman community</span></div>
      </section>

      <section className="community-content">
        {authLoading ? (
          <div className="community-loading"><LoaderCircle className="spin" size={22} /> Checking your account…</div>
        ) : isAuthenticated ? (
          <div className="community-forms">
            <form className="community-form" onSubmit={submitTestimonyForm}>
              <div className="form-heading"><span className="community-icon"><Quote size={18} /></span><div><h2>Share a testimony</h2><p>A moment of grace, answered prayer, or quiet faithfulness.</p></div></div>
              <label>Title<input value={testimonyTitle} onChange={event => setTestimonyTitle(event.target.value)} placeholder="What would you call this story?" maxLength={180} required /></label>
              <label>Your testimony<textarea value={testimonyContent} onChange={event => setTestimonyContent(event.target.value)} placeholder="Share only what you feel comfortable making public…" minLength={20} maxLength={5000} required /></label>
              <button className="community-submit" type="submit" disabled={submitTestimony.isPending}><Send size={17} /> {submitTestimony.isPending ? "Sharing…" : "Share testimony"}</button>
            </form>

            <form className="community-form review-form" onSubmit={submitReviewForm}>
              <div className="form-heading"><span className="community-icon"><HeartHandshake size={18} /></span><div><h2>Review The watchman</h2><p>What has helped you pray, reflect, or stay consistent?</p></div></div>
              <fieldset className="star-picker"><legend>Your rating</legend><div>{[1, 2, 3, 4, 5].map(star => <button key={star} type="button" onClick={() => setReviewRating(star)} aria-label={`${star} star${star === 1 ? "" : "s"}`} aria-pressed={reviewRating === star}><Star size={25} fill={star <= reviewRating ? "currentColor" : "none"} /></button>)}</div></fieldset>
              <label>Your review<textarea value={reviewContent} onChange={event => setReviewContent(event.target.value)} placeholder="A few honest words about your experience…" minLength={3} maxLength={1200} required /></label>
              <button className="community-submit" type="submit" disabled={submitReview.isPending}><Send size={17} /> {submitReview.isPending ? "Sharing…" : "Share review"}</button>
            </form>
          </div>
        ) : (
          <section className="community-signin"><HeartHandshake size={27} /><h2>Make room for your story</h2><p>Sign in to share a testimony or review. Your name is shown with your post so the community can recognize a real voice.</p><Link href="/" className="community-submit">Sign in to share</Link></section>
        )}

        <section className="community-feed" aria-labelledby="community-feed-title">
          <div className="feed-heading"><div><p className="overline">From the community</p><h2 id="community-feed-title">Words of remembrance</h2></div><span>{(community.data?.testimonies.length ?? 0) + (community.data?.reviews.length ?? 0)} shared</span></div>
          {community.isLoading ? <div className="community-loading"><LoaderCircle className="spin" size={22} /> Opening the community book…</div> : (
            <div className="community-posts">
              {(community.data?.testimonies ?? []).map(post => <article className="community-post testimony-post" key={`testimony-${post.id}`}><div className="post-meta"><span className="post-type">Testimony</span><time>{formatDate(post.createdAt)}</time></div><h3>{post.title}</h3><p>{post.content}</p><small>— {displayName(post.authorName)}</small></article>)}
              {(community.data?.reviews ?? []).map(post => <article className="community-post review-post" key={`review-${post.id}`}><div className="post-meta"><span className="post-type">Review <span className="post-stars" aria-label={`${post.rating} out of 5 stars`}>{"★".repeat(post.rating)}{"☆".repeat(5 - post.rating)}</span></span><time>{formatDate(post.createdAt)}</time></div><p>{post.content}</p><small>— {displayName(post.authorName)}</small></article>)}
              {!community.data?.testimonies.length && !community.data?.reviews.length && <div className="community-empty"><Quote size={25} /><h3>The first page is waiting</h3><p>When you are ready, share a small remembrance of God's faithfulness.</p></div>}
            </div>
          )}
        </section>
      </section>
    </main>
  );
}
