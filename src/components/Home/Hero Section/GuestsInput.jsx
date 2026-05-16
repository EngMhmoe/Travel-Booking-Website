//import React
import * as React from "react";

//import Components material UI
import {
  Box,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  OutlinedInput,
  IconButton,
  Typography,
  Stack,
  Button,
} from "@mui/material";

//import Components material UI
import AddIcon from "@mui/icons-material/Add";
import RemoveIcon from "@mui/icons-material/Remove";
import GroupsIcon from "@mui/icons-material/Groups";

export default function GuestsSelect() {
  const PRIMARY = "#f26f55";
  const MAX_GUESTS = 8;

  const [guests, setGuests] = React.useState({
    adults: 1,
    children: 0,
  });

  const [open, setOpen] = React.useState(false);

  const handleChange = (type, action) => {
    setGuests((prev) => {
      const total = prev.adults + prev.children;
      const increment = action === "inc" ? 1 : -1;
      const value = prev[type] + increment;

      if (action === "inc" && total >= MAX_GUESTS) return prev;
      if (action === "dec" && value < (type === "adults" ? 1 : 0)) return prev;

      return { ...prev, [type]: value };
    });
  };

  const renderValue = () => {
    const parts = [];
    if (guests.adults > 0) parts.push(`${guests.adults} Adults`);
    if (guests.children > 0) parts.push(`${guests.children} Child`);
    return parts.join(" · ") || "Guests";
  };

  const Counter = ({ label, subtitle, value, min, type }) => (
    <MenuItem disableRipple sx={{ pointerEvents: "auto" }}>
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          width: "100%",
          alignItems: "center",
        }}
      >
        <Box>
          <Typography fontWeight={600} color={PRIMARY}>
            {label}
          </Typography>

          <Typography variant="body2" color="text.secondary">
            {subtitle}
          </Typography>
        </Box>

        <Stack direction="row" alignItems="center" spacing={0}>
          <IconButton
            size="small"
            onClick={() => handleChange(type, "dec")}
            disabled={value <= min}
            sx={{
              border: "1px solid #ddd",
              color: PRIMARY,
              "&:disabled": { color: "#ccc" },
            }}
          >
            <RemoveIcon fontSize="small" />
          </IconButton>

          <Typography width={20} textAlign="center">
            {value}

            {/* {guests.adults} */}
          </Typography>

          <IconButton
            size="small"
            onClick={() => handleChange(type, "inc")}
            disabled={guests.adults + guests.children >= MAX_GUESTS}
            sx={{
              border: "1px solid #ddd",
              color: PRIMARY,
            }}
          >
            <AddIcon fontSize="small" />
          </IconButton>
        </Stack>
      </Box>
    </MenuItem>
  );

  return (
    <Box>
      <FormControl sx={{ width: "100%" }}>
        <InputLabel>Guests</InputLabel>

        <Select
          MenuProps={{
            disableScrollLock: true,
          }}
          value="Guests"
          open={open}
          onClose={() => setOpen(false)}
          onOpen={() => setOpen(true)}
          displayEmpty
          input={<OutlinedInput label="Guests" />}
          renderValue={() => (
            <Stack direction="row" alignItems="center" spacing={1}>
              <GroupsIcon fontSize="small" sx={{ color: PRIMARY }} />
              <Typography fontWeight={500}>{renderValue()}</Typography>
            </Stack>
          )}
          sx={{ borderRadius: 1 }}
        >
          <Counter
            label="Adults"
            subtitle="Age 13+"
            value={guests.adults}
            min={1}
            type="adults"
          />
          <Counter
            label="Children"
            subtitle="Age 2–12"
            value={guests.children}
            min={0}
            type="children"
          />
          {/* Done Button */}
          <MenuItem
            disableRipple
            sx={{
              justifyContent: "center",
              pointerEvents: "auto",
            }}
          >
            <Button
              onClick={() => setOpen(false)}
              sx={{
                backgroundColor: PRIMARY,
                color: "white",
                fontWeight: "bold",
              }}
            >
              Done
            </Button>
          </MenuItem>
        </Select>
      </FormControl>
    </Box>
  );
}
