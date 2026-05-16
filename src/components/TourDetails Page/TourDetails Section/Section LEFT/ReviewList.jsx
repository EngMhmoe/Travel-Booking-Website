//import React ICons
import {
  FaStar,
  FaHeart,
  FaReply,
  FaThumbsUp,
  FaThumbsDown,
  FaClock,
} from "react-icons/fa";
import { BsFillSendFill } from "react-icons/bs";

//import framer-motion
import { motion } from "framer-motion";

export default function ReviewList({
  reviews,
  visible,
  setActiveReply,
  toggleAction,
  activeReply,
  replyText,
  setReplyText,
  addReply,
}) {
  return (
    <section className="space-y-10">
      <h1 className="font-semibold text-2xl text-(--primary-color) text-shadow-lg text-shadow-black/10  mb-10">
        Showing <span className="text-(--primary-pera)">{visible}</span> Reviews
      </h1>

      {/* //////////////////////////////////////////////////////////////// */}
      {/* //////////////////////////////////////////////////////////////// */}

      {reviews.slice(0, visible).map((rev, index) => (
        <motion.div
          key={rev.id}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className={`p-5 border border-black/10 shadow rounded-3xl flex flex-col gap-3 text-(--primary-pera) ${
            index % 2 ? "sm:ml-15" : ""
          }`}
        >
          <section className="w-full flex md:flex-row flex-col  items-center gap-4">
            <img
              // src={`https://i.pravatar.cc/150?img=${rev.id}`}
              src="https://i.pravatar.cc/100"
              className="w-20 h-20 rounded-full"
            />

            {/* //////////////////////////////////////////////////////////////// */}
            {/* //////////////////////////////////////////////////////////////// */}

            {/* Header */}
            <div className="flex justify-between w-full">
              <div className="flex flex-col gap-1">
                <h4 className="font-semibold text-xl">{rev.name}</h4>
                {/* //////////////////////////////////////////////////////////////// */}
                {/* //////////////////////////////////////////////////////////////// */}
                <div className="flex items-center gap-2 text-md">
                  <FaClock className="text-(--primary-color2)" /> {rev.time}
                </div>
              </div>

              {/* //////////////////////////////////////////////////////////////// */}
              {/* //////////////////////////////////////////////////////////////// */}

              <div className="flex gap-1">
                {[...Array(rev.rating)].map((_, i) => (
                  <FaStar key={i} className="text-yellow-400 drop-shadow" />
                ))}
              </div>
            </div>
          </section>

          {/* //////////////////////////////////////////////////////////////// */}
          {/* //////////////////////////////////////////////////////////////// */}

          <div className="flex-1">
            {/* Text */}
            <p className="mt-2 text-md">{rev.description}</p>

            {/* //////////////////////////////////////////////////////////////// */}
            {/* //////////////////////////////////////////////////////////////// */}

            {/* Actions */}
            <div className="flex items-center justify-between gap-5 mt-4">
              <button
                onClick={() => setActiveReply(rev.id)}
                className="flex items-center gap-1.5 font-bold hover:text-(--primary-color2) cursor-pointer duration-1000"
              >
                <FaReply className="text-(--primary-color2)" /> Reply
              </button>

              {/* //////////////////////////////////////////////////////////////// */}
              {/* //////////////////////////////////////////////////////////////// */}

              <section className="flex items-center gap-5">
                <button
                  onClick={() => toggleAction(rev.id, "like")}
                  className={`flex items-center gap-1 cursor-pointer ${
                    rev.userActions.liked ? "text-blue-500" : ""
                  }`}
                >
                  <FaThumbsUp /> {rev.likes}
                </button>

                {/* //////////////////////////////////////////////////////////////// */}
                {/* //////////////////////////////////////////////////////////////// */}

                <button
                  onClick={() => toggleAction(rev.id, "dislike")}
                  className={`flex items-center gap-1 cursor-pointer ${
                    rev.userActions.disliked ? "text-(--primary-color2)" : ""
                  }`}
                >
                  <FaThumbsDown /> {rev.dislikes}
                </button>

                {/* //////////////////////////////////////////////////////////////// */}
                {/* //////////////////////////////////////////////////////////////// */}

                <button
                  onClick={() => toggleAction(rev.id, "heart")}
                  className={`flex items-center gap-1 cursor-pointer ${
                    rev.userActions.loved ? "text-(--primary-color)" : ""
                  }`}
                >
                  <FaHeart /> {rev.hearts}
                </button>
              </section>
            </div>

            {/* //////////////////////////////////////////////////////////////// */}
            {/* //////////////////////////////////////////////////////////////// */}

            {/* Reply Input */}
            {activeReply === rev.id && (
              <div className="mt-4">
                <input
                  value={replyText[rev.id] || ""}
                  onChange={(e) =>
                    setReplyText({
                      ...replyText,
                      [rev.id]: e.target.value,
                    })
                  }
                  className="border border-black/25 focus:outline-(--primary-color2) p-2.5 rounded-xl w-full"
                  placeholder="Write reply..."
                />

                {/* //////////////////////////////////////////////////////////////// */}
                {/* //////////////////////////////////////////////////////////////// */}

                <button
                  onClick={() => addReply(rev.id)}
                  className="flex items-center gap-2.5 mt-4 bg-(--primary-pera) hover:bg-(--primary-color) shadow-md shadow-black/50 duration-1000 cursor-pointer text-white px-5 py-1.5 rounded-4xl rounded-bl-none"
                >
                  Send Reply
                  <BsFillSendFill />
                </button>
              </div>
            )}

            {/* //////////////////////////////////////////////////////////////// */}
            {/* //////////////////////////////////////////////////////////////// */}

            {/* Replies */}
            {rev.replies.map((r, i) => (
              <p key={i} className="text-sm text-gray-500 mt-2 ml-4">
                ↳ {r}
              </p>
            ))}
          </div>
        </motion.div>
      ))}
    </section>
  );
}
