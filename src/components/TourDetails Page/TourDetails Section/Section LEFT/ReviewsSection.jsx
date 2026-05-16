//import react Hooks
import { useState, useEffect } from "react";

//import Components
import ReviewSummary from "./ReviewSummary";
import ReviewList from "./ReviewList";
import AddReviewFrom from "./AddReviewForm";
import LoadMore from "./LoadMore";

//import framer-motion";
import { motion } from "framer-motion";

//
const STORAGE_KEY = "tour_reviews";

//
const initialReviews = [
  {
    id: 1,
    name: "Kenneth Evan",
    time: "1 day ago",
    rating: 5,
    description:
      "There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form, by injected humourmust explain to you how all this mistaken idea of denouncing pleasure words.",
    likes: 12,
    dislikes: 2,
    hearts: 5,
    replies: [],
    userActions: { liked: false, disliked: false, loved: false },
  },
  {
    id: 2,
    name: "Erich T. Geno",
    time: "2 days ago",
    rating: 4,
    description:
      "There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form, by injected humourmust explain to you how all this mistaken idea of denouncing pleasure words.",
    likes: 5,
    dislikes: 1,
    hearts: 3,
    replies: [],
    userActions: { liked: false, disliked: false, loved: false },
  },
];

//
const FadeUp = ({ children }) => (
  //
  <motion.div
    initial={{ opacity: 0, y: 120 }}
    whileInView={{ opacity: 20, y: 0 }}
    transition={{ duration: 1.5 }}
    viewport={{ once: true }}
  >
    {children}
  </motion.div>
);

export default function ReviewsSection() {
  // ================= LOAD FROM LOCAL =================
  const [reviews, setReviews] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : initialReviews;
  });

  const [visible, setVisible] = useState(2);
  const [replyText, setReplyText] = useState({});
  const [activeReply, setActiveReply] = useState(null);

  // ================= SAVE TO LOCAL =================
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(reviews));
  }, [reviews]);

  // ================= TOGGLE ACTION =================
  const toggleAction = (id, type) => {
    setReviews((prev) =>
      prev.map((rev) => {
        if (rev.id !== id) return rev;

        let updated = { ...rev };

        if (type === "like") {
          updated.userActions.liked = !updated.userActions.liked;
          updated.likes += updated.userActions.liked ? 1 : -1;
        }

        if (type === "dislike") {
          updated.userActions.disliked = !updated.userActions.disliked;
          updated.dislikes += updated.userActions.disliked ? 1 : -1;
        }

        if (type === "heart") {
          updated.userActions.loved = !updated.userActions.loved;
          updated.hearts += updated.userActions.loved ? 1 : -1;
        }

        return updated;
      }),
    );
  };

  // ================= ADD REPLY =================
  const addReply = (id) => {
    if (!replyText[id]) return;

    setReviews((prev) =>
      prev.map((rev) =>
        rev.id === id
          ? { ...rev, replies: [...rev.replies, replyText[id]] }
          : rev,
      ),
    );

    setReplyText({ ...replyText, [id]: "" });
    setActiveReply(null);
  };

  // ================= ADD REVIEW =================
  const addReview = (review) => {
    setReviews((prev) => [review, ...prev]);
  };

  return (
    <div className="space-y-10">
      {/* ReviewSummary */}
      <FadeUp>
        <ReviewSummary />
      </FadeUp>

      {/* ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}
      {/* ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}
      {/* ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}

      {/* ================= REVIEWS ================= */}
      <FadeUp>
        <ReviewList
          reviews={reviews}
          visible={visible}
          setActiveReply={setActiveReply}
          toggleAction={toggleAction}
          activeReply={activeReply}
          replyText={replyText}
          setReplyText={setReplyText}
          addReply={addReply}
        />
      </FadeUp>

      {/* ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}
      {/* ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}
      {/* ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}

      {/* ================= LOAD MORE ================= */}
      <FadeUp>
        <LoadMore visible={visible} reviews={reviews} setVisible={setVisible} />
      </FadeUp>

      {/* ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}
      {/* ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}
      {/* ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}

      {/* ================= ADD REVIEW ================= */}
      <FadeUp>
        <AddReviewFrom addReview={addReview} />
      </FadeUp>
    </div>
  );
}
