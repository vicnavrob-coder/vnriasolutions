import Link from 'next/link';

interface CTAButtonProps {
  href: string;
  text: string;
  size?: 'sm' | 'md' | 'lg';
  variant?: 'primary' | 'secondary' | 'success';
  fullWidth?: boolean;
  external?: boolean;
}

export default function CTAButton({
  href,
  text,
  size = 'md',
  variant = 'primary',
  fullWidth = false,
  external = true,
}: CTAButtonProps) {
  const sizeClasses = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-lg',
  };

  const variantClasses = {
    primary: 'bg-gradient-to-r from-purple-600 to-violet-600 hover:from-purple-500 hover:to-violet-500 text-white',
    secondary: 'bg-gray-800 hover:bg-gray-700 border border-gray-700 text-white',
    success: 'bg-green-600 hover:bg-green-500 text-white',
  };

  const className = `
    inline-flex items-center justify-center gap-2 rounded-lg font-bold
    transition-all duration-200 hover:scale-105 hover:shadow-lg
    ${sizeClasses[size]}
    ${variantClasses[variant]}
    ${fullWidth ? 'w-full' : ''}
  `;

  if (external && href) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={className}
      >
        {text}
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
        </svg>
      </a>
    );
  }

  return (
    <Link href={href} className={className}>
      {text}
      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
      </svg>
    </Link>
  );
}
