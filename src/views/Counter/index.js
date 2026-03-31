import React from "react";
import PropTypes from "prop-types";
import { Button, Typography, Box } from "@mui/material";
import styles from "./styles";

const Counter = ({ count, increment, decrement, reset }) => (
  <Box sx={styles.container}>
    <Typography variant="h3">{count}</Typography>
    <Box sx={styles.buttons}>
      <Button variant="contained" onClick={increment}>Increment</Button>
      <Button variant="contained" onClick={decrement}>Decrement</Button>
      <Button variant="outlined" onClick={reset}>Reset</Button>
    </Box>
  </Box>
);

Counter.propTypes = {
  count: PropTypes.number.isRequired,
  increment: PropTypes.func.isRequired,
  decrement: PropTypes.func.isRequired,
  reset: PropTypes.func.isRequired
};

export default Counter;