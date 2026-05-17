import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addPost, getPosts, likePost, dislikePost, deletePost } from "../Features/PostSlice";

const Reviews = () => {
  const dispatch = useDispatch();
  const { posts } = useSelector((state) => state.posts);
  const user = useSelector((state) => state.users.user);

  const [message, setMessage] = useState("");

  useEffect(() => {
    dispatch(getPosts());
  }, [dispatch]);

  const currentUserId = user?._id;
  const isAdmin = user?.role === "admin";

  const handlePost = () => {
    if (!message.trim()) return alert("Write something first");

    dispatch(
      addPost({
        postMsg: message,
        userId: currentUserId,
        username: user?.username || user?.name || "Salon Client",
      })
    );
    setMessage("");
  };

  return (
    <div className="reviews-page reviews-page-luxury">
      <section className="reviews-layout">
        <div className="page-header text-center">
          <div className="page-eyebrow">Client testimonials</div>
          <h1 className="page-title">What our clients say</h1>
          <p className="page-subtitle mx-auto">
            Share your experience and explore kind words from other salon guests.
          </p>
        </div>

        <div className="glass-card card review-form-card review-form-card-luxury">
          <div className="mb-3">
            <label className="fw-bold mb-2">Write your review</label>
            <textarea
              className="form-control"
              placeholder="Tell us about your experience at the salon..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
            />
          </div>

          <button className="btn btn-main w-100" onClick={handlePost}>
            Publish Review
          </button>
        </div>

        <div className="review-list">
          {posts.length === 0 ? (
            <div className="glass-card card empty-copy">
              No reviews yet. Be the first to share your experience.
            </div>
          ) : (
            posts.map((post) => {
              const displayName =
                post.username ||
                post.userName ||
                post.email ||
                user?.username ||
                user?.name ||
                "Salon Client";
              const initial = displayName.charAt(0).toUpperCase();
              const likedByUser = !!currentUserId && (post.likes?.users || []).includes(currentUserId);
              const dislikedByUser = !!currentUserId && (post.dislikes?.users || []).includes(currentUserId);

              return (
                <div key={post._id} className="glass-card review-card review-card-luxury">
                  <div className="review-avatar">{initial}</div>

                  <div className="review-content">
                    <div className="review-head align-items-start">
                      <div>
                        <h5>Salon Client</h5>
                        <div className="reviewer-name">{displayName}</div>
                        <div className="badge-soft mt-2">Verified salon review</div>
                      </div>
                    </div>

                    <p>{post.postMsg}</p>

                    <div className="review-actions">
                      <button
                        className={`btn ${likedByUser ? "btn-main" : "btn-outline-success"}`}
                        onClick={() => currentUserId && dispatch(likePost({ id: post._id, userId: currentUserId }))}
                        disabled={!currentUserId}
                        title={!currentUserId ? "Please login to like a review" : ""}
                      >
                        👍 Helpful {post.likes?.count || 0}
                      </button>

                      <button
                        className={`btn ${dislikedByUser ? "btn-danger" : "btn-outline-danger"}`}
                        onClick={() => currentUserId && dispatch(dislikePost({ id: post._id, userId: currentUserId }))}
                        disabled={!currentUserId}
                        title={!currentUserId ? "Please login to react to a review" : ""}
                      >
                        👎 Not for me {post.dislikes?.count || 0}
                      </button>

                      {isAdmin && (
                        <button
                          className="btn btn-danger"
                          onClick={() => {
                            if (window.confirm("Delete this review?")) {
                              dispatch(deletePost(post._id));
                            }
                          }}
                        >
                          Delete Review
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </section>
    </div>
  );
};

export default Reviews;
