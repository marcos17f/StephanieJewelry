import Image from "next/image";

// Arquivo único do logo: para trocar, substitua public/media/logo.png (ou ajuste aqui).
export function Logo({ className = "" }: { className?: string }) {
  return (
    <Image src="/media/logo.png" alt="Stephanie Jewelry" width={1044} height={312} priority className={`h-10 w-auto sm:h-12 ${className}`} />
  );
}
