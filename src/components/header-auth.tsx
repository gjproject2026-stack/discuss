'use client';

import { Button, Avatar, Popover } from "@heroui/react";
import { useSession } from "next-auth/react";
import * as actions from "@/actions";

export default function HeaderAuth() {
    const session = useSession();

    let authContent: React.ReactNode;
    if (session.status === "loading") {
        authContent = null;
    } else if (session?.data?.user) {
        authContent = (
            <Popover>
                <Popover.Trigger>
                    <Avatar>
                        <Avatar.Image alt="Profile Image" src={session.data.user.image || undefined} />
                        <Avatar.Fallback>PI</Avatar.Fallback>
                    </Avatar>
                </Popover.Trigger>
                <Popover.Content placement="left">
                    <form action={actions.signOut}>
                        <Button type="submit" variant="danger">
                            Sign Out
                        </Button>
                    </form>
                </Popover.Content>
            </Popover>);
    } else {
        authContent = <>
            <form action={actions.signIn}>
                <Button type="submit" variant="secondary">
                    Sign In
                </Button>
            </form>
            <form action={actions.signIn}>
                <Button type="submit">
                    Sign Up
                </Button>
            </form>
        </>;
    }

    return authContent;
}