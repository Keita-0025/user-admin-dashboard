import { memo } from "react";
import { Link as RouterLink } from "react-router-dom";
import { Button, Link, Drawer, Separator, Stack } from "@chakra-ui/react";

export interface NavLinkItem {
  to: string;
  label: string;
}

interface NavDrawerProps {
  open: boolean;
  onOpenChange: (details: { open: boolean }) => void;
  onClose: () => void;
  links: NavLinkItem[];
  onLogout: () => void;
}

export const NavDrawer = memo(
  ({ open, onOpenChange, onClose, links, onLogout }: NavDrawerProps) => {
    return (
      <Drawer.Root
        open={open}
        onOpenChange={(e) => onOpenChange(e)}
        placement="start"
        size="sm"
      >
        <Drawer.Backdrop />
        <Drawer.Positioner>
          <Drawer.Content>
            <Drawer.Header>
              <Drawer.Title>メニュー</Drawer.Title>
              <Drawer.CloseTrigger />
            </Drawer.Header>
            <Drawer.Body>
              <Stack gap={2}>
                {links.map(({ to, label }) => (
                  <Link key={to} asChild>
                    <RouterLink to={to} onClick={onClose}>
                      {label}
                    </RouterLink>
                  </Link>
                ))}
                <Separator />
                <Button variant="outline" size="sm" onClick={onLogout}>
                  ログアウト
                </Button>
              </Stack>
            </Drawer.Body>
          </Drawer.Content>
        </Drawer.Positioner>
      </Drawer.Root>
    );
  },
);
