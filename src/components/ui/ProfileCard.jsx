import styles from "./ProfileCard.module.css";

function getInitials(name = "") {
  const parts = name
    .replace(/^(Dr\.|Mr\.|Ms\.|Sh\.|Shri\.|Prof\.)\s*/i, "")
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  if (parts.length === 0) return "?";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

const ProfileCard = ({
  name,
  role,
  institution,
  location,
  details,
  img,
  phone,
  showAvatar = false,
  variant = "default",
}) => {
  const affiliation = [institution, location]
    .map((part) => (part ? part.trim() : ""))
    .filter(Boolean)
    .join(", ");

  const hasImage = Boolean(img && img.trim());

  return (
    <article
      className={`${styles.card} ${variant === "compact" ? styles.compact : ""}`}
    >
      {hasImage ? (
        <div className={styles.avatarWrap}>
          <img
            src={img}
            alt={name}
            loading="lazy"
            className={
              variant === "circular" ? styles.avatarCircle : styles.avatarRect
            }
          />
        </div>
      ) : (
        showAvatar && (
          <div className={styles.avatarPlaceholder} aria-hidden="true">
            {getInitials(name)}
          </div>
        )
      )}

      <h3 className={styles.name}>{name}</h3>
      {role && <p className={styles.role}>{role}</p>}
      {affiliation && <p className={styles.affiliation}>{affiliation}</p>}
      {details && <p className={styles.details}>{details}</p>}
      {phone && (
        <p className={styles.phone}>
          <span>Contact: </span>
          <a href={`tel:${phone.replace(/\s+/g, "")}`}>{phone}</a>
        </p>
      )}
    </article>
  );
};

export default ProfileCard;
