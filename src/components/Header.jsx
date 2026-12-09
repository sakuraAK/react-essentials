import reactImage from '../assets/jsx-ui.png';


function Header() {
  return  (
    <header>
      <img src={reactImage} alt="Atom"></img>
      <h1>
        Your Tasks
      </h1>
      <p>
        Something something ...
      </p>
    </header>
  );
}


export default Header;