import Image from "next/image";
import Link from "next/link";
import { Card, CardContent } from "./ui/card";
import { Button } from "./ui/button";
import { MenuIcon } from "lucide-react";

const Header = () => {
  return (
    <Card>
      <CardContent className="px-5 py-8 justify-between items-center flex flex-row">
        <Link href="/">
          <Image src="/logo.png" alt="Barber Manager" width={70} height={70} priority />
        </Link>
        <Button asChild variant="outline" size="icon" className="h-8 w-8">
          <Link href="/barbershops" aria-label="Ver todas as barbearias">
            <MenuIcon size={16} />
          </Link>
        </Button>
      </CardContent>
    </Card>
  );
};

export default Header;
