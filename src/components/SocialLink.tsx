
interface SocialLinkProps {
  icon: React.ReactNode;
  bgColor: string;
  text: string;
}

const SocialLink: React.FC<SocialLinkProps> = ({ icon, bgColor, text }) => {
  return (
    <a 
      href="#" 
      className="d-flex align-items-center text-white text-decoration-none mb-3 p-0" 
      style={{ 
        background: bgColor,
        width: '100%'
      }}
    >
      <div 
        className="d-flex align-items-center justify-content-center py-4" 
        style={{ 
          width: '65px',
          minWidth: '65px',
          background: 'rgba(0, 0, 0, .2)',
          fontSize: '1.25rem'
        }}
      >
        {icon}
      </div>
      <span className="font-weight-medium px-3">{text}</span>
    </a>
  );
};


export default SocialLink;