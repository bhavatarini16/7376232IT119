import React, { useState } from "react";

import {
  Container,
  Typography,
  Card,
  CardContent,
  Grid,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Chip,
  Box,
} from "@mui/material";

function App() {

  const notificationData = [
    {
      id: 1,
      type: "Placement",
      message: "TCS Hiring Drive for Final Year Students",
      time: "08 May 2026 - 10:00 AM",
    },
    {
      id: 2,
      type: "Result",
      message: "Semester Results Published",
      time: "08 May 2026 - 09:30 AM",
    },
    {
      id: 3,
      type: "Event",
      message: "Tech Fest Registration Open",
      time: "08 May 2026 - 08:00 AM",
    },
    {
      id: 4,
      type: "Placement",
      message: "Infosys Internship Opportunity",
      time: "07 May 2026 - 05:30 PM",
    },
    {
      id: 5,
      type: "Event",
      message: "Coding Contest Tonight",
      time: "07 May 2026 - 06:00 PM",
    },
  ];

  const [selectedType, setSelectedType] = useState("All");

  const priorityOrder = {
    Placement: 3,
    Result: 2,
    Event: 1,
  };

  const sortedNotifications = [...notificationData].sort((a, b) => {
    return priorityOrder[b.type] - priorityOrder[a.type];
  });

  const filteredNotifications =
    selectedType === "All"
      ? sortedNotifications
      : sortedNotifications.filter(
          (item) => item.type === selectedType
        );

  const getChipColor = (type) => {

    if (type === "Placement") {
      return "success";
    }

    if (type === "Result") {
      return "primary";
    }

    return "warning";
  };

  return (

    <Box
      sx={{
        minHeight: "100vh",
        backgroundColor: "#f4f6f8",
        paddingTop: 5,
        paddingBottom: 5,
      }}
    >

      <Container maxWidth="lg">

        <Typography
          variant="h4"
          sx={{
            fontWeight: "bold",
            marginBottom: 1,
          }}
        >
          Campus Notifications Dashboard
        </Typography>

        <Typography
          variant="body1"
          sx={{
            color: "gray",
            marginBottom: 4,
          }}
        >
          Priority based notification management system
        </Typography>

        <FormControl
          sx={{
            minWidth: 220,
            marginBottom: 4,
            backgroundColor: "white",
          }}
        >

          <InputLabel>
            Filter Notifications
          </InputLabel>

          <Select
            value={selectedType}
            label="Filter Notifications"
            onChange={(e) =>
              setSelectedType(e.target.value)
            }
          >

            <MenuItem value="All">
              All
            </MenuItem>

            <MenuItem value="Placement">
              Placement
            </MenuItem>

            <MenuItem value="Result">
              Result
            </MenuItem>

            <MenuItem value="Event">
              Event
            </MenuItem>

          </Select>

        </FormControl>

        <Grid container spacing={3}>

          {filteredNotifications.map((item) => (

            <Grid item xs={12} sm={6} md={4} key={item.id}>

              <Card
                sx={{
                  borderRadius: 3,
                  boxShadow: 3,
                  transition: "0.3s",
                  height: "100%",
                  "&:hover": {
                    transform: "translateY(-5px)",
                  },
                }}
              >

                <CardContent>

                  <Chip
                    label={item.type}
                    color={getChipColor(item.type)}
                    sx={{
                      marginBottom: 2,
                    }}
                  />

                  <Typography
                    variant="h6"
                    sx={{
                      marginBottom: 2,
                    }}
                  >
                    {item.message}
                  </Typography>

                  <Typography
                    variant="body2"
                    color="text.secondary"
                  >
                    {item.time}
                  </Typography>

                </CardContent>

              </Card>

            </Grid>
          ))}

        </Grid>

      </Container>

    </Box>
  );
}

export default App;