//import React Hooks
import React, { useState } from "react";

//Import Components
import ToastCancelModal from "./ToastCancelModal";
import Header from "./Header";
import MyBookingHistoryTable from "./MyBookingHistoryTable";
import BtnLoadMore from "./BtnLoadMore";
import ViewModalDetails from "./ViewModalDetails";

//import framer-motion
import { motion, AnimatePresence } from "framer-motion";

//import bookingsData
import { bookingsData } from "../bookingsData";

export default function MyBookingHistorySection() {
  //
  const [orders, setOrders] = useState(bookingsData);
  //
  const [rows, setRows] = useState(5);
  //
  const [loading, setLoading] = useState(false);

  //
  const [viewItem, setViewItem] = useState(null);
  //
  const [cancelItem, setCancelItem] = useState(null);

  //
  const [toast, setToast] = useState(false);

  //
  const visibleData = orders.slice(0, rows);

  //
  const loadMore = () => {
    setLoading(true);

    setTimeout(() => {
      setRows((prev) => prev + 3);
      setLoading(false);
    }, 700);
  };

  //
  const statusStyle = {
    Confirmed: "bg-emerald-100 text-emerald-600",
    Pending: "bg-amber-100 text-amber-600",
    Cancelled: "bg-rose-100 text-rose-600",
  };

  return (
    <section className="bg-(--secondary-color) text-(--primary-pera) rounded-[40px]  py-7 px-5 border-2 border-gray-100 overflow-hidden relative">
      {/* Toast */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: -80, scale: 0.85 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -60, scale: 0 }}
            transition={{ duration: 0.45 }}
            className="fixed top-5 left-1/2 -translate-x-1/2 z-[9999]"
          >
            <ToastCancelModal />
          </motion.div>
        )}
      </AnimatePresence>

      {/* ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}
      {/* ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}
      {/* ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}

      {/* Header */}
      <Header orders={orders} />

      {/* ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}
      {/* ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}
      {/* ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}

      {/* Table */}
      <div className="overflow-x-auto">
        <MyBookingHistoryTable
          visibleData={visibleData}
          statusStyle={statusStyle}
          setViewItem={setViewItem}
          setCancelItem={setCancelItem}
        />
      </div>

      {/* ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}
      {/* ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}
      {/* ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}

      {/* Load More */}
      {rows < orders.length && (
        <BtnLoadMore loadMore={loadMore} loading={loading} />
      )}

      {/* ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}
      {/* ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}
      {/* ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}

      {/* View Modal */}
      <ViewModalDetails viewItem={viewItem} setViewItem={setViewItem} />
    </section>
  );
}
