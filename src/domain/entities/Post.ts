// src/domain/entities/Post.ts

export interface PostProps {
  id: number;
  title: string;
  body: string;
  tags: string[];
  reactions: {
    likes: number;
    dislikes: number;
  };
  views: number;
  userId: number;
}

export class Post {
  public id: number;
  public title: string;
  public body: string;
  public tags: string[];
  public reactions: {
    likes: number;
    dislikes: number;
  };
  public views: number;
  public userId: number;

  constructor(props: PostProps) {
    this.id = props.id;
    this.title = props.title;
    this.body = props.body;
    this.tags = props.tags;
    this.reactions = props.reactions;
    this.views = props.views;
    this.userId = props.userId;
  }
}
