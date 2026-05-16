import Pagination from "@mui/material/Pagination";
import Stack from "@mui/material/Stack";
import { useState } from "react";

export default function PaginationComponentUI() {
  const [page, setPage] = useState(1);

  const handleChange = (event, value) => {
    setPage(value);

    console.log("الصفحة الحالية:", value);

    // هنا تعمل أي حاجة
    // API call
    // navigate
    // fetch data
    // scroll
  };

  return (
    <div className="flex justify-center mt-15 mb-10">
      <Stack spacing={2}>
        <Pagination
          count={10} // عدد الصفحات
          page={page} // الصفحة الحالية
          onChange={handleChange}
          // color="primary"
          // variant="outlined"
          sx={{
            "& .MuiPaginationItem-root": {
              color: "white",
              backgroundColor: "#ff6200",
            },

            "& .Mui-selected": {
              backgroundColor: "red !important",
              color: "white",
            },

            "& .MuiPaginationItem-root:hover": {
              backgroundColor: "red",
            },
          }}
        />
      </Stack>
    </div>
  );
}
