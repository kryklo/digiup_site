export default function Logo({ footer = false }: { footer?: boolean }) {
  return (
    <span className="logotype">
      {!footer && (
        <img
          className="dark:hidden"
          src="/Transparent LogoType.png"
          alt="DigiUp IT C&S"
        />
      )}
      <img
        className={footer ? '' : 'hidden dark:block'}
        src="/Transparent LogoTypeDarkMode.png"
        alt="DigiUp IT C&S"
      />
      {!footer && (
        <svg
          aria-hidden="true"
          viewBox="0 0 1647 762"
          fill="none"
          stroke="currentColor"
          strokeWidth="13"
          strokeLinecap="round"
        >
          <path pathLength="1" d="M341 381H169" />
          <path pathLength="1" d="M341 266H192L166 240M341 496H192L166 522" />
          <path pathLength="1" d="M341 146H268L246 124M341 616H268L246 638" />
        </svg>
      )}
    </span>
  );
}
