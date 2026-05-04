// hooks/useChatTheme.ts
type Theme = 'dark' | 'light';

export function useChatTheme() {
  const [theme, setTheme] = useState<Theme>('dark');

  useEffect(() => {
    // Detect site's theme
    const html = document.documentElement;
    const isLight = html.classList.contains('light') || 
                   (!html.classList.contains('dark') && 
                    window.matchMedia('(prefers-color-scheme: light)').matches);
    setTheme(isLight ? 'light' : 'dark');

    // Watch for changes
    const observer = new MutationObserver(() => {
      const isLightNow = html.classList.contains('light') || 
                        (!html.classList.contains('dark') && 
                         window.matchMedia('(prefers-color-scheme: light)').matches);
      setTheme(isLightNow ? 'light' : 'dark');
    });
    
    observer.observe(html, { attributes: true, attributeFilter: ['class'] });
    return () => observer.disconnect();
  }, []);

  return theme;
}