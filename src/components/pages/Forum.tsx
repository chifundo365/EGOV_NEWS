import { useState, useEffect } from "react";
import { FaComment, FaUserCircle } from "react-icons/fa";
import { Button, Form } from "react-bootstrap";
import { GrowingSpinner } from "../Spinners";

// --- Types ---
export type Council = {
  _id: string;
  name: string;
};

export type User = {
  _id: string;
  userName: string;
};

export type Comment = {
  user: User;
  text: string;
};

export type ForumPost = {
  id: string;
  title: string;
  content: string;
  comments: Comment[];
  postedBy: User;
  council: Council;
};

// --- Dummy Data ---
const dummyUser: User = {
  _id: "1",
  userName: "Jane Doe"
};

const dummyCouncil: Council = {
  _id: "101",
  name: "Lilongwe City Council"
};

const dummyPosts: ForumPost[] = [
  {
    id: "p1",
    title: "How to get a business license?",
    content:
      "Can someone guide me through the process of obtaining a business license in Lilongwe?",
    comments: [
      { user: { _id: "4", userName: "Peter Zulu" }, text: "Visit the council office." },
      { user: { _id: "5", userName: "Grace Mtika" }, text: "You need to fill out a form first." }
    ],
    postedBy: { _id: "2", userName: "John Smith" },
    council: dummyCouncil
  },
  {
    id: "p2",
    title: "Water supply issues",
    content: "Is anyone else experiencing water supply interruptions this week?",
    comments: [
      { user: { _id: "6", userName: "Daniel Banda" }, text: "Yes, it's been off since Monday." },
      { user: { _id: "7", userName: "Lucy Chirwa" }, text: "Council says repairs are ongoing." }
    ],
    postedBy: { _id: "3", userName: "Alice Banda" },
    council: dummyCouncil
  }
];

// --- Main Component ---
const Forum = () => {
  const [posts, setPosts] = useState<ForumPost[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [fetching, setFetching] = useState<boolean>(false);
  const [errorLoading, setErrorLoading] = useState<boolean>(false);
  const [newPostTitle, setNewPostTitle] = useState("");
  const [newPostContent, setNewPostContent] = useState("");

  useEffect(() => {
    let delayTimer: ReturnType<typeof setTimeout> | null = null;
    setFetching(true);

    delayTimer = setTimeout(() => setLoading(true), 300);

    // Simulate fetching posts (replace with real API call if needed)
    setTimeout(() => {
      setPosts(dummyPosts);
      setFetching(false);
      setLoading(false);
      if (delayTimer) clearTimeout(delayTimer);
    }, 800);
  }, []);

  if (fetching && loading)
    return (
     <GrowingSpinner/>
    );

  if (errorLoading)
    return (
      <div className="container my-5">
        <div className="alert alert-danger">
          Failed to load forum posts. Please try again later.
        </div>
      </div>
    );

  const handleCreatePost = () => {
    if (!newPostContent.trim() || !newPostTitle.trim()) return;

    const newPost: ForumPost = {
      id: Math.random().toString(),
      title: newPostTitle.trim(),
      content: newPostContent.trim(),
      comments: [],
      postedBy: dummyUser,
      council: dummyCouncil
    };

    setPosts([newPost, ...posts]);
    setNewPostTitle("");
    setNewPostContent("");
  };

  const handleAddComment = (postId: string, commentText: string) => {
    const newComment: Comment = {
      user: dummyUser, // assume current user
      text: commentText
    };

    setPosts(prev =>
      prev.map(post =>
        post.id === postId
          ? { ...post, comments: [...post.comments, newComment] }
          : post
      )
    );
  };

  return (
    <div className="container my-4">
      <div className="row">
        {/* Page Title */}
        <div className="col-12">
          <div className="section-title">
            <h4 className="m-0 text-uppercase font-weight-bold">
              Forum <span className="pr-3">|</span> POST, COMMENT, DISCUSS
            </h4>
          </div>
        </div>
        {/* Create Post Section */}
        <div className="col-lg-4 mb-4">
          <div className="bg-white p-4 border rounded shadow-sm h-100">
            <h5 className="text-uppercase font-weight-bold mb-3">Create a Post</h5>
            <Form.Group controlId="postTitle" className="mb-2">
              <Form.Control
                type="text"
                placeholder="Post Title"
                value={newPostTitle}
                onChange={e => setNewPostTitle(e.target.value)}
              />
            </Form.Group>
            <Form.Group controlId="postContent" className="mb-2">
              <Form.Control
                as="textarea"
                rows={3}
                placeholder="What's on your mind?"
                value={newPostContent}
                onChange={e => setNewPostContent(e.target.value)}
              />
            </Form.Group>
            <Button onClick={handleCreatePost} variant="primary" className="w-100">
              Post
            </Button>
          </div>
        </div>
        {/* Forum Posts */}
        <div className="col-lg-8">
          {posts.length === 0 ? (
            <div className="text-muted text-center py-5">No posts available</div>
          ) : (
            posts.map(post => (
              <div className="bg-white p-4 border mb-4 rounded shadow-sm" key={post.id}>
                <div className="d-flex justify-content-between align-items-center mb-2">
                  <div className="d-flex align-items-center">
                    <FaUserCircle
                      color="#9abadf"
                      className="me-2"
                      style={{ width: "25px", height: "25px" }}
                    />
                    <div>
                      <strong>{post.postedBy.userName}</strong>
                      <div className="text-muted small">{post.council.name}</div>
                    </div>
                  </div>
                  <div className="text-muted">
                    <FaComment className="me-1" /> {post.comments.length}
                  </div>
                </div>
                <h6 className="fw-bold">{post.title}</h6>
                <p>{post.content}</p>
                <CommentSection
                  postId={post.id}
                  comments={post.comments}
                  onAddComment={handleAddComment}
                />
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

// --- Comment Section ---
const CommentSection = ({
  postId,
  comments,
  onAddComment
}: {
  postId: string;
  comments: Comment[];
  onAddComment: (postId: string, comment: string) => void;
}) => {
  const [newComment, setNewComment] = useState("");

  const submitComment = () => {
    if (!newComment.trim()) return;
    onAddComment(postId, newComment.trim());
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
      <Button
        variant="outline-primary"
        size="sm"
        className="mt-2"
        onClick={submitComment}
      >
        Comment
      </Button>
      <ul className="list-unstyled mt-2">
        {comments.map((comment, idx) => (
          <li key={idx} className="border-bottom pb-2 mb-2">
            <strong>{comment.user.userName}</strong>: {comment.text}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Forum;
