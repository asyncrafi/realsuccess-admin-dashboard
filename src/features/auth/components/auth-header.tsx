import Image from "next/image";

interface AuthHeaderProps {
  title?: string;
  subtitle?: string;
}

export function AuthHeader({
  title = "Welcome Real Success",
  subtitle,
}: AuthHeaderProps) {
  return (
    <div className="flex flex-col items-center text-center space-y-3 mb-6">
      <Image
        src="/logo.png"
        alt="Real Success Logo"
        width={640}
        height={433}
        priority
        unoptimized
        className="h-20 w-auto object-contain select-none mb-1"
      />
      <h1 className="text-2xl font-bold tracking-tight text-gray-900 md:text-3xl">
        {title}
      </h1>
      {subtitle && (
        <p className="text-sm text-gray-500 max-w-sm font-normal">
          {subtitle}
        </p>
      )}
    </div>
  );
}
