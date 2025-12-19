import FormControl from "@mui/material/FormControl";
import InputLabel from "@mui/material/InputLabel";
import Select from "@mui/material/Select";
import MenuItem from "@mui/material/MenuItem";

const CustomSelect = ({
  label,
  required = false,
  value,
  onChange,
  options = [],
  sx = {},
}) => {
  const labelId = `${label}-label`;

  return (
    <FormControl
      sx={{
        width: "350px",
        marginTop: "15px",
        ...sx,
      }}
    >
      <InputLabel
        id={labelId}
        sx={{
          color: "#000000",
          fontFamily: "Gill Sans, sans-serif",
          fontSize: "14px",
          fontWeight: "550",
          "&.Mui-focused": {
            color: "#000000",
          },
        }}
      >
        {label} {required && "*"}
      </InputLabel>

      <Select
        labelId={labelId}
        value={value}
        label={label}   
        onChange={onChange}
        sx={{
          background: "linear-gradient(to right, #ffffff, #F2F2F2)",
          fontSize: "13px",
          color: "#000000",
          borderRadius: "10px",
          fontFamily: "Gill Sans, sans-serif",

          "& .MuiOutlinedInput-notchedOutline": {
            border: "1px solid gray",
            borderRadius: "10px",
          },

          "&:hover .MuiOutlinedInput-notchedOutline": {
            border: "1px solid #000000",
          },

          "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
            border: "0.5px solid #000000",
            boxShadow: "0px 0px 9px rgba(0, 0, 0, 0.4)",
          },
        }}
      >
        {options.map((opt) => (
          <MenuItem key={opt.value} value={opt.value}>
            {opt.label}
          </MenuItem>
        ))}
      </Select>
    </FormControl>
  );
};

export default CustomSelect;
