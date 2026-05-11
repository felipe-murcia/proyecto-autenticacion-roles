// src/presentation/pages/Comment/CommentPage.tsx

import { Card } from "primereact/card";
import { Avatar } from "primereact/avatar";
import { Tag } from "primereact/tag";
import { ProgressSpinner } from "primereact/progressspinner";
import { Message } from "primereact/message";
import { Paginator } from "primereact/paginator";
import { useState } from "react";
import { useComments } from "../../hooks/useComments";
import "./CommentPage.css";

export default function CommentPage() {
  const { comments, loading, error, total, setSkip, limit, setLimit } = useComments();
  const [first, setFirst] = useState(0);

  const onPageChange = (e: { first: number; rows: number }) => {
    setFirst(e.first);
    setSkip(e.first);
    if (e.rows !== limit) {
      setLimit(e.rows);
    }
  };

  if (error) {
    return (
      <div className="comments-page">
        <Message 
          severity="error" 
          text={`Error: ${error}`}
          style={{ width: "100%" }}
        />
      </div>
    );
  }

  return (
    <div className="comments-page">
      <div className="comments-header">
        <h1>Comments</h1>
        <p className="comments-count">Total comments: {total}</p>
      </div>

      {loading ? (
        <div className="spinner-container">
          <ProgressSpinner />
        </div>
      ) : (
        <>
          <div className="comments-list">
            {comments.map((comment) => (
              <Card key={comment.id} className="comment-card" pt={{ content: { style: { padding: 0 } }, body: { style: { padding: 0 } } }}>
                <div className="comment-header">
                  <Avatar 
                    icon="pi pi-user"
                    size="large" 
                    shape="circle"
                    style={{ backgroundColor: '#667eea', color: '#ffffff' }}
                  />
                  <div className="comment-user-info">
                    <h4 className="comment-user-name">{comment.user.fullName}</h4>
                    <p className="comment-username">@{comment.user.username}</p>
                  </div>
                  <Tag 
                    value={`Post #${comment.postId}`}
                    severity="info"
                    className="comment-post-badge"
                  />
                </div>

                <div className="comment-body">
                  <p className="comment-text">{comment.body}</p>
                </div>

                <div className="comment-footer">
                  <div className="comment-likes">
                    <span className="likes-icon">❤️</span>
                    <span className="likes-count">{comment.likes}</span>
                    <span>likes</span>
                  </div>
                  <span className="comment-id">#{comment.id}</span>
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
            />
          </div>
        </>
      )}
    </div>
  );
}
