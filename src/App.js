import React from 'react'
import { Navbar } from './components/Navbar';
import { Home } from './components/Home';
import { createRequire } from 'module';

var require = createRequire(import.meta.url);
var module = { exports: {} };

function App() {
  return (
    <>
      <div className="layout-wrapper d-lg-flex">
        <Navbar />
        <Home />
      </div>
    </>
  );
}

export default App;
