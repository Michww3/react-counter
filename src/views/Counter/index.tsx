import React from "react";
import { Button, Typography, Box } from "@mui/material";
import styles from "./styles";

interface CounterProps {
  count: number;
  increment: () => void;
  decrement: () => void;
  reset: () => void;
}

const Counter = ({ count, increment, decrement, reset }: CounterProps) => (
  <Box sx={styles.container}>
    <Typography variant="h3">{count}</Typography>
    <Box sx={styles.buttons}>
      <Button variant="contained" onClick={increment}>Increment</Button>
      <Button variant="contained" onClick={decrement}>Decrement</Button>
      <Button variant="outlined" onClick={reset}>Reset</Button>
    </Box>
  </Box>
);

export default Counter;