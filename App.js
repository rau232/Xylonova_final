import React, { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import Screens from './src/screens/Screens';

export default function App() {
  const [stack, setStack] = useState(['welcome']);
  const [progress, setProgress] = useState({ puzzleDone: false, session2: false });
  const screen = stack[stack.length - 1];

  const nav = {
    go: (k) => setStack((s) => [...s, k]),
    back: () => setStack((s) => (s.length > 1 ? s.slice(0, -1) : s)),
    home: () => setStack(['welcome']),
    menu: () => setStack((s) => (s[s.length - 1] === 'features' ? s : [...s, 'features'])),
  };

  const Screen = Screens[screen];
  return (
    <>
      <StatusBar hidden />
      <Screen key={screen} nav={nav} progress={progress} setProgress={setProgress} />
    </>
  );
}
