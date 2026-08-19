import Link from "next/link";
import Image from "next/image";

type SidebarPopupProps = {
  isOpen: boolean;
  onClose: () => void;
};

const SidebarPopup: React.FC<SidebarPopupProps> = ({ isOpen, onClose }) => {
  return (

    <div id="sidebar-popup" className={`sidebar-popup ${isOpen ? "popup-visible" : ""}`}>
        <div className="popup-inner">
            <div className="close-popup" onClick={onClose}><i className="icon-close"></i></div>
            <figure className="logo-box"><a href="index.html"><Image src="/assets/images/logo.png" alt="Logo" width={155} height={36} priority /></a></figure>
            <div className="form-inner">
                <form action="/" method="post">
                    <div className="form-group">
                        <label>Email</label>
                        <input type="email" name="email" placeholder="hello@example.com" required />
                    </div>
                    <div className="form-group">
                        <label>Password</label>
                        <input type="password" name="password" placeholder="your password" required />
                    </div>
                    <div className="forgot-password">
                        <div className="check-box-one">
                            <input className="check" type="checkbox" id="checkbox0" />
                            <label htmlFor="checkbox0">Remember Me</label>
                        </div>
                        <button type="button">Forgot</button>
                    </div>
                    <div className="message-btn mb_17">
                        <button type="submit" className="theme-btn"><span>Login</span></button>
                    </div>
                    <div className="text-box">
                        <p>New customer? <Link href="/account">Create account.</Link></p>
                    </div>
                </form>
            </div>
            <div className="inner-box">
                <div className="icon-box"><i className="icon-appointment"></i></div>
                <div className="light-icon"><i className="icon-appointment"></i></div>
                <h3>Get <span>Custom <br />Tour</span> Solutions Now!</h3>
                <Link href="/appointment" className="theme-btn"><span>Appointment</span></Link>
            </div>
            <div className="copyright">
                <p>Copyrights &copy; {new Date().getFullYear()} <Link href="/">Flexiva</Link>, All Rights Reserved.</p>
            </div>
        </div>
    </div>
  );
};

export default SidebarPopup;
