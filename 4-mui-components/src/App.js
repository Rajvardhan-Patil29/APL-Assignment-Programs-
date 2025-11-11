import React from 'react';
import {
  Button,
  TextField,
  Checkbox,
  FormControlLabel,
  Slider,
  AppBar,
  Toolbar,
  Typography,
  Container
} from '@mui/material';
import './App.css';

function App() {
  return (
    <div className="App">
      {/* Top AppBar */}
      <AppBar position="static">
        <Toolbar>
          <Typography variant="h6" component="div">
            MUI Components
          </Typography>
        </Toolbar>
      </AppBar>

      {/* Main Content */}
      <Container sx={{ padding: 3 }}>
        <h2>1. Button</h2>
        <Button variant="contained" color="primary">
          Primary Button
        </Button>

        <h2>2. TextField</h2>
        <TextField label="Standard" variant="standard" />

        <h2>3. Checkbox</h2>
        <FormControlLabel control={<Checkbox defaultChecked />} label="Label" />

        <h2>4. Slider</h2>
        <Slider defaultValue={30} aria-label="Default" valueLabelDisplay="auto" />

        <h2>5. AppBar</h2>
        <p>The AppBar is displayed at the top of the page.</p>
      </Container>
    </div>
  );
}

export default App;
