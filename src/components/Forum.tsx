import { useState } from "react";
import { FaComment, FaUserCircle } from "react-icons/fa";
import { Button, Form } from "react-bootstrap";

export type Council = {
  _id: string;
  name: string;
};

export type User = {
  _id: string;
  userName: string;
};

export type ForumPost = {
  id: string;
  content: string;
  comments: string[];
  postedBy: User;
  council: Council;
};

const dummyUser: User = {
  _id: "1",
  userName: "Jane Doe"
};

const dummyCouncil: Council = {
  _id: "101",
  name: "Lilongwe City Council"
};

const Forum = () => {
  const [posts, setPosts] = useState<ForumPost[]>([]);
  const [newPostContent, setNewPostContent] = useState("");

  const handleCreatePost = () => {
    if (!newPostContent.trim()) return;
    const newPost: ForumPost = {
      id: Math.random().toString(),
      content: newPostContent,
      comments: [],
      postedBy: dummyUser,
      council: dummyCouncil
    };
    setPosts([newPost, ...posts]);
    setNewPostContent("");
  };

  const handleAddComment = (postId: string, comment: string) => {
    setPosts(prev =>
      prev.map(post =>
        post.id === postId
          ? { ...post, comments: [...post.comments, comment] }
          : post
      )
    );
  };

  return (
    <div className="container mt-4">
      <div className="row">
        <div className="col-lg-8">
          <div className="bg-white p-4 border mb-4">
            <h5 className="text-uppercase font-weight-bold mb-3">Create a Post</h5>
            <Form.Group controlId="postContent">
              <Form.Control
                as="textarea"
                rows={3}
                placeholder="What's on your mind?"
                value={newPostContent}
                onChange={e => setNewPostContent(e.target.value)}
              />
            </Form.Group>
            <Button onClick={handleCreatePost} variant="primary">
              Post
            </Button>
          </div>

          {posts.map(post => (
            <div className="bg-white p-4 border mb-4" key={post.id}>
              <div className="d-flex justify-content-between align-items-center mb-2">
                <div className="d-flex align-items-center">
                  <FaUserCircle
                    color="#9abadf"
                    className="mr-2"
                    style={{ width: "25px", height: "25px" }}
                  />
                  <div>
                    <strong>{post.postedBy.userName}</strong>
                    <div className="text-muted small">{post.council.name}</div>
                  </div>
                </div>
                <div>
                  <FaComment className="mr-1" /> {post.comments.length}
                </div>
              </div>
              <p>{post.content}</p>
              <CommentSection
                postId={post.id}
                comments={post.comments}
                onAddComment={handleAddComment}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const CommentSection = ({
  postId,
  comments,
  onAddComment
}: {
  postId: string;
  comments: string[];
  onAddComment: (postId: string, comment: string) => void;
}) => {
  const [newComment, setNewComment] = useState("");

  const submitComment = () => {
    if (!newComment.trim()) return;
    onAddComment(postId, newComment);
    setNewComment("");
  };

  return (
    <div className="mt-3">
      <Form.Control
        type="text"
        placeholder="Write a comment..."
        value={newComment}
        onChange={e => setNewComment(e.target.value)}
      />
      <Button variant="outline-primary" size="sm" className="mt-2" onClick={submitComment}>
        Comment
      </Button>
      <ul className="list-unstyled mt-2">
        {comments.map((comment, idx) => (
          <li key={idx} className="border-bottom pb-2 mb-2">
            {comment}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Forum;
