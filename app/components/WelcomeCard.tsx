import Link from "next/link";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "../../components/ui/card";
import { Button } from "../../components/ui/button";

const WelcomeCard = () => {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">Welcome to DevBlog! 👋</CardTitle>
      </CardHeader>
      <CardContent className="text-sm text-muted-foreground">
        <p className="mb-4">
          DevBlog is a community of developers sharing knowledge, ideas, and
          experiences.
        </p>
        <div className="space-y-2 flex gap-2">
          <Link href="/register" className="flex-1">
            <Button className="w-full">Create Account</Button>
          </Link>
          <Link href="/login" className="flex-1">
            <Button variant="outline" className="w-full">
              Sign In
            </Button>
          </Link>
        </div>
      </CardContent>
    </Card>
  );
};

export default WelcomeCard;
