// src/domain/entities/Comment.ts

export interface CommentUser {
  id: number;
  username: string;
  fullName: string;
}

export interface CommentProps {
  id: number;
  body: string;
  postId: number;
  likes: number;
  user: CommentUser;
}

export class Comment {
  public id: number;
  public body: string;
  public postId: number;
  public likes: number;
  public user: CommentUser;

  constructor(props: CommentProps) {
    this.id = props.id;
    this.body = props.body;
    this.postId = props.postId;
    this.likes = props.likes;
    this.user = props.user;
  }
}
