// src/presentation/pages/Post/PostPage.tsx

import { Card } from "primereact/card";
import { Tag } from "primereact/tag";
import { ProgressSpinner } from "primereact/progressspinner";
import { Message } from "primereact/message";
import { Paginator } from "primereact/paginator";
import { useState } from "react";
import { usePosts } from "../../hooks/usePosts";
import "./PostPage.css";

export default function PostPage() {
  const { posts, loading, error, total, setSkip, limit, setLimit } = usePosts();
  const [first, setFirst] = useState(0);

  const onPageChange = (e: { first: number; rows: number }) => {
    setFirst(e.first);
    setSkip(e.first);
  };

  if (error) {
    return (
      <div className="post-page">
        <Message 
          severity="error" 
          text={`Error: ${error}`}
          style={{ width: "100%" }}
        />
      </div>
    );
  }

  return (
    <div className="post-page">
      <div className="post-header">
        <h1>Posts</h1>
        <p className="post-count">Total posts: {total}</p>
      </div>

      {loading ? (
        <div className="spinner-container">
          <ProgressSpinner />
        </div>
      ) : (
        <>
          <div className="posts-grid">
            {posts.map((post) => (
              <Card 
                key={post.id} 
                className="post-card"
                title={
                  <div className="post-card-header">
                    <h3>{post.title}</h3>
                    <span className="post-id">#{post.id}</span>
                  </div>
                }
              >
                <div className="post-content">
                  <p className="post-body">{post.body}</p>

                  <div className="post-tags">
                    {post.tags.map((tag, index) => (
                      <Tag 
                        key={index} 
                        value={tag} 
                        severity="info"
                        className="post-tag"
                      />
                    ))}
                  </div>

                  <div className="post-stats">
                    <div className="stat">
                      <span className="stat-icon">👁️</span>
                      <span className="stat-value">{post.views}</span>
                      <span className="stat-label">views</span>
                    </div>
                    <div className="stat">
                      <span className="stat-icon">👍</span>
                      <span className="stat-value">{post.reactions.likes}</span>
                      <span className="stat-label">likes</span>
                    </div>
                    <div className="stat">
                      <span className="stat-icon">👎</span>
                      <span className="stat-value">{post.reactions.dislikes}</span>
                      <span className="stat-label">dislikes</span>
                    </div>
                    <div className="stat">
                      <span className="stat-icon">👤</span>
                      <span className="stat-value">{post.userId}</span>
                      <span className="stat-label">user</span>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>

          <div className="paginator-container">
            <Paginator 
              first={first}
              rows={limit}
              totalRecords={total}
              onPageChange={onPageChange}
              rowsPerPageOptions={[10, 20, 30]}
              onRowsPerPageChange={(e) => setLimit(e.value)}
            />
          </div>
        </>
      )}
    </div>
  );
}
