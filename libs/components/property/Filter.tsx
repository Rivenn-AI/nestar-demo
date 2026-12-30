import React, { useState } from "react";
import {
  Stack,
  Typography,
  Checkbox,
  Button,
  OutlinedInput,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Tooltip,
  IconButton,
} from "@mui/material";
import { propertySquare } from "../../config";
import RefreshIcon from "@mui/icons-material/Refresh";

const propertyLocation = [
  "SEOUL",
  "BUSAN",
  "INCHEON",
  "DAEGU",
  "GYEONGJU",
  "GWANGJU",
  "CHONJU",
  "DAEJON",
  "JEJU",
];
const propertyType = ["APARTMENT", "VILLA", "HOUSE"];
const propertyCount = ["Any", "1", "2", "3", "4", "5+"];
const propertyOptions = ["Barter", "Rent"];

const Filter = () => {
  const [searchText, setSearchText] = useState<string>("");
  const [showMore, setShowMore] = useState<boolean>(false);
  const [propertyPrice, setPropertyPrice] = useState({
    start: 0,
    end: 250000,
  });

  return (
    <Stack className={"filter-main"}>
      <Stack className={"find-your-home"} mb={"40px"}>
        <Typography className={"title-main"}>Find Your Home</Typography>
        <Stack className={"input-box"}>
          <OutlinedInput
            value={searchText}
            type={"text"}
            className={"search-input"}
            placeholder={"What are you looking?"}
            onChange={(e: any) => setSearchText(e.target.value)}
          />
          <img src={"/img/icons/search_icon.png"} alt={""} />
          <Tooltip title="Reset">
            <IconButton>
              <RefreshIcon />
            </IconButton>
          </Tooltip>
        </Stack>
      </Stack>
      <Stack className={"find-your-home"} mb={"30px"}>
        <p className={"title"} style={{ textShadow: "0px 3px 4px #b9b9b9" }}>
          Location
        </p>
        <Stack className={"property-location"}>
          {propertyLocation.map((location) => (
            <Stack className={"check-box"} key={location}>
              <Checkbox
                id={location}
                className={"property-checkbox"}
                color={"default"}
                size={"small"}
              />
              <label htmlFor={location}>{location}</label>
            </Stack>
          ))}
        </Stack>
      </Stack>
      <Stack className={"find-your-home"} mb={"30px"}>
        <Typography className={"title"}>Property Type</Typography>
        {propertyType.map((type) => (
          <Stack className={"check-box"} key={type}>
            <Checkbox
              id={type}
              className={"property-checkbox"}
              color={"default"}
              size={"small"}
            />
            <label htmlFor={type}>{type}</label>
          </Stack>
        ))}
      </Stack>
      <Stack className={"find-your-home"} mb={"30px"}>
        <Typography className={"title"}>Rooms</Typography>
        <Stack className={"button-group"}>
          {propertyCount.map((count) => (
            <Button key={count} className={count === "Any" ? "active" : ""}>
              {count}
            </Button>
          ))}
        </Stack>
      </Stack>
      <Stack className={"find-your-home"} mb={"30px"}>
        <Typography className={"title"}>Bedrooms</Typography>
        <Stack className={"button-group"}>
          {propertyCount.map((count) => (
            <Button key={count} className={count === "Any" ? "active" : ""}>
              {count}
            </Button>
          ))}
        </Stack>
      </Stack>
      <Stack className={"find-your-home"} mb={"30px"}>
        <Typography className={"title"}>Options</Typography>
        {propertyOptions.map((option) => (
          <Stack className={"check-box"} key={option}>
            <Checkbox
              id={option}
              className={"property-checkbox"}
              color={"default"}
              size={"small"}
            />
            <label htmlFor={option}>{option}</label>
          </Stack>
        ))}
      </Stack>
      <Stack className={"find-your-home"} mb={"30px"}>
        <Typography className={"title"}>Square meter</Typography>
        <Stack className={"range-box"}>
          <FormControl>
            <InputLabel id="square-min-label">Min</InputLabel>
            <Select
              labelId="square-min-label"
              id="square-min"
              label="Min"
              defaultValue={0}
            >
              {propertySquare.map((square) => (
                <MenuItem value={square} key={square}>
                  {square}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
          <div className={"central-divider"}></div>
          <FormControl>
            <InputLabel id="square-max-label">Max</InputLabel>
            <Select
              labelId="square-max-label"
              id="square-max"
              label="Max"
              defaultValue={500}
            >
              {propertySquare.map((square) => (
                <MenuItem value={square} key={square}>
                  {square}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </Stack>
      </Stack>
      <Stack className={"find-your-home"}>
        <Typography className={"title"}>Price Range</Typography>
        <Stack className={"range-box"}>
          <input
            type="number"
            placeholder="$ min"
            min={0}
            value={propertyPrice.start}
            onChange={(e) =>
              setPropertyPrice({
                ...propertyPrice,
                start: Number(e.target.value),
              })
            }
          />
          <div className={"central-divider"}></div>
          <input
            type="number"
            placeholder="$ max"
            min={0}
            value={propertyPrice.end}
            onChange={(e) =>
              setPropertyPrice({
                ...propertyPrice,
                end: Number(e.target.value),
              })
            }
          />
        </Stack>
      </Stack>
    </Stack>
  );
};

export default Filter;
