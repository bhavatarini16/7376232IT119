import React, { useEffect, useState } from "react";

import {
  Container,
  Typography,
  Card,
  CardContent,
  Grid,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Box,
  Chip,
} from "@mui/material";

function App() {

  const [notifications, setNotifications] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [type, setType] = useState("All");

  const priorityMap = {
    Placement: 3,
    Result: 2,
    Event: 1,
  };

  const mockData = [
    {
      ID: "1",
      Type: "Placement",
      Message: "TCS Hiring Drive",
      Timestamp: "2026-05-08 10:00",
    },
    {
      ID: "2",
      Type: "Result",
      Message: "Semester Results Published",
      Timestamp: "2026-05-08 09:30",
    },
    {
      ID: "3",
      Type: "Event",
      Message: "Tech Fest Tomorrow",
      Timestamp: "2026-05-08 08:00",
    },
  ];

  const fetchNotifications = async () => {

    try {

      const response = await fetch(
        "http://4.224.186.213/evaluation-service/notifications"
      );

      const data = await response.json();

      const sorted = data.notifications.sort(
        (a, b) => priorityMap[b.Type] - priorityMap[a.Type]
      );

      setNotifications(sorted);
      setFiltered(sorted.slice(0, 10));

    } catch (error) {

      const sorted = mockData.sort(
        (a, b) => priorityMap[b.Type] - priorityMap[a.Type]
      );

      setNotifications(sorted);
      setFiltered(sorted);
    }
  };

  useEffect(() => {
    fetchNotifications();
  }, []);

  const handleFilter = (selectedType) => {

    setType(selectedType);

    if (selectedType === "All") {
      setFiltered(notifications.slice(0, 10));
    } else {

      const filteredData = notifications.filter(
        (item) => item.Type === selectedType
      );

      setFiltered(filteredData);
    }
  };

  const getColor = (type) => {

    if (type === "Placement") return "success";
    if (type === "Result") return "primary";

    return "warning";
  };

  return (

    <Box
      sx={{
        minHeight: "100vh",
        background:
          "linear-gradient(to right, #eef2f3, #dfe9f3)",
        py: 5,
      }}
    >

      <Container maxWidth="lg">

        <Typography
          variant="h3"
          fontWeight="bold"
          gutterBottom
        >
          Campus Notifications Dashboard
        </Typography>

        <Typography
          variant="subtitle1"
          sx={{ mb: 4 }}
        >
          Priority Based Notification Management System
        </Typography>

        <FormControl
          sx={{
            minWidth: 250,
            mb: 4,
            background: "white",
            borderRadius: 2,
          }}
        >
          <InputLabel>Notification Type</InputLabel>

          <Select
            value={type}
            label="Notification Type"
            onChange={(e) => handleFilter(e.target.value)}
          >
            <MenuItem value="All">All</MenuItem>
            <MenuItem value="Placement">Placement</MenuItem>
            <MenuItem value="Result">Result</MenuItem>
            <MenuItem value="Event">Event</MenuItem>
          </Select>

        </FormControl>

        <Grid container spacing={4}>

          {filtered.map((item) => (

            <Grid item xs={12} sm={6} md={4} key={item.ID}>

              <Card
                sx={{
                  borderRadius: 4,
                  transition: "0.3s",
                  boxShadow: 5,
                  "&:hover": {
                    transform: "translateY(-6px)",
                  },
                }}
              >

                <CardContent>

                  <Chip
                    label={item.Type}
                    color={getColor(item.Type)}
                    sx={{ mb: 2 }}
                  />

                  <Typography
                    variant="h6"
                    fontWeight="bold"
                    gutterBottom
                  >
                    {item.Message}
                  </Typography>

                  <Typography
                    variant="body2"
                    color="text.secondary"
                  >
                    {item.Timestamp}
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