import { Models } from "appwrite";

export type INavLink = {
  imgURL: string;
  route: string;
  label: string;
};

export type IUpdateUser = {
  userId: string;
  name: string;
  bio: string;
  imageId: string;
  imageUrl: string;
  file: File[];
};

export type INewPost = {
  userId: string;
  caption: string;
  file: File[];
  location?: string;
  tags?: string;
};

export type IUpdatePost = {
  postId: string;
  caption: string;
  imageId: string;
  imageUrl: string;
  file: File[];
  location?: string;
  tags?: string;
};

export type IUser = {
  id: string;
  name: string;
  username: string;
  email: string;
  imageUrl: string;
  bio: string;
};

export type INewUser = {
  name: string;
  email: string;
  username: string;
  password: string;
};

export type IPost = Models.Document & {
  userId: string;
  caption: string;
  imageId: string;
  imageUrl: string;
  location?: string;
  tags?: string[];
  creator: IUser;
};

export type ISavedPost = Models.Document & {
  user: IUser;
  post: IPost;
};

export type ILikePost = Models.Document & {
  user: IUser;
  post: IPost;
};