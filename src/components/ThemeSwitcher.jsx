import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { toggleTheme } from '../redux/slices/themeSlice';

const ThemeSwitcher = () => {
  const theme = useSelector(state => state.theme);
  const dispatch = useDispatch();

  return (
    <button onClick={() => dispatch(toggleTheme())}>
      Змінити тему: {theme === 'light' ? 'Світла' : 'Темна'}
    </button>
  );
};

export default ThemeSwitcher;
