// import dayjs from "dayjs";
// import React from "react";

//import date-pickers
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { DesktopDatePicker } from "@mui/x-date-pickers/DesktopDatePicker";

export default function DateRangeCalendarInput() {
  //   const [value, setValue] = React.useState(dayjs("2022-04-17"));

  return (
    <LocalizationProvider dateAdapter={AdapterDayjs}>
      <DesktopDatePicker
        label="dd-mm-yyyy"
        // value={value}
        // onChange={(newValue) => setValue(newValue)}
      />
    </LocalizationProvider>
  );
}
