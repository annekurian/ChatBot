import { Link } from 'react-router';
const NavBar = () => {
  return (
    <div className="flex flex-col w-1/5 mt-5 pt-5 gap-3">
      <ul>
        <li>
          <Link to="/chat">Theme Park Guide</Link>
        </li>
        <li>
          <Link to="/reviews">Review Summarizer</Link>
        </li>
      </ul>
    </div>
  );
};

export default NavBar;
