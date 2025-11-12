import { FaFacebook, FaTwitter, FaInstagram, FaLinkedin, FaPhone, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";
import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-grid">
          {/* Brand Section */}
          <div className="footer-section">
            <h4 className="footer-title">🏡 HomeWise</h4>
            <p className="footer-text">
              Nền tảng đặt phòng thông minh, giúp bạn tìm kiếm và đặt chỗ ở lý tưởng
              một cách dễ dàng và nhanh chóng.
            </p>
            <div className="footer-socials">
              <a href="#facebook" className="social-link" title="Facebook">
                <FaFacebook />
              </a>
              <a href="#twitter" className="social-link" title="Twitter">
                <FaTwitter />
              </a>
              <a href="#instagram" className="social-link" title="Instagram">
                <FaInstagram />
              </a>
              <a href="#linkedin" className="social-link" title="LinkedIn">
                <FaLinkedin />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="footer-section">
            <h4 className="footer-title">Khám phá</h4>
            <ul className="footer-links">
              <li><a href="#hotels">Khách sạn</a></li>
              <li><a href="#destinations">Điểm đến phổ biến</a></li>
              <li><a href="#deals">Ưu đãi đặc biệt</a></li>
              <li><a href="#blog">Blog du lịch</a></li>
            </ul>
          </div>

          {/* Support */}
          <div className="footer-section">
            <h4 className="footer-title">Hỗ trợ</h4>
            <ul className="footer-links">
              <li><a href="#help">Trung tâm trợ giúp</a></li>
              <li><a href="#contact">Liên hệ chúng tôi</a></li>
              <li><a href="#faq">Câu hỏi thường gặp</a></li>
              <li><a href="#cancellation">Chính sách hủy bỏ</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="footer-section">
            <h4 className="footer-title">Liên hệ</h4>
            <div className="contact-item">
              <FaPhone size={14} />
              <span>+84 123 456 789</span>
            </div>
            <div className="contact-item">
              <FaEnvelope size={14} />
              <span>support@homewise.vn</span>
            </div>
            <div className="contact-item">
              <FaMapMarkerAlt size={14} />
              <span>Hà Nội, Việt Nam</span>
            </div>
          </div>
        </div>

        {/* Divider */}
        <hr className="footer-divider" />

        {/* Bottom */}
        <div className="footer-bottom">
          <p className="footer-copyright">
            © {new Date().getFullYear()} HomeWise. Tất cả quyền được bảo lưu.
          </p>
          <div className="footer-legal">
            <a href="#privacy">Chính sách bảo mật</a>
            <span className="divider">|</span>
            <a href="#terms">Điều khoản sử dụng</a>
            <span className="divider">|</span>
            <a href="#cookies">Chính sách cookie</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
