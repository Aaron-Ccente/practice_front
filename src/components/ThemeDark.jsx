import { useState } from 'react'

export default function ThemeDark() {
  const [theme, setTheme] = useState('light');

  const handleChangeTheme = () =>{
    const newTheme = theme === 'light' ? 'dark': 'light';
    const root = document.documentElement;
    if(newTheme === 'dark'){
      root.classList.add('dark');
    }
    else{
      root.classList.remove('dark');
    }
    setTheme(newTheme);
  }
  return (
    <div onClick={handleChangeTheme}>
      {theme === 'light' ? 'Cambiar a modo oscuro': 'Cambiar a modo claro'}
    </div>
  )
}
