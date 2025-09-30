import { createContext, useState, useMemo, useCallback } from 'react';
import { DefaultTheme } from 'react-native-paper';

import { typeColors } from '../constants/typesColor';


export const ThemeContext = createContext();

const ThemeProvider = ({ children }) => {
  const [type, setType] = useState('grass');

  const changeType = useCallback((newType) => {
    setType(newType);
  }, []);

  const theme = useMemo(() => {
      const pokemonColor = typeColors[type];

    return {
      ...DefaultTheme,
      colors: {
        ...DefaultTheme.colors,
        primary: pokemonColor.primary,
        background: pokemonColor.background,
      },
    };
  }, [type]);

  const contextValue = useMemo(() => ({
    type,
    setType: changeType,
    theme,
  }), [type, changeType, theme]);

  return (
    <ThemeContext.Provider value={contextValue}>
        {children}
    </ThemeContext.Provider>
  );
}

export default ThemeProvider;
