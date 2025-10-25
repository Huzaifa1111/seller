const getSession = () => {
  const sessionJSON = window.localStorage.getItem('session');

  if (sessionJSON) return JSON.parse(sessionJSON);
  return {};
};

const setSession = (userData: any) => {
  if (userData) {
    localStorage.setItem('session', JSON.stringify(userData));
  } else {
    localStorage.removeItem('session');

  }
};

export { getSession, setSession };