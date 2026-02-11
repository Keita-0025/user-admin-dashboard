import { memo } from "react";
import { Link as RouterLink } from "react-router-dom";
import { Link, Drawer, Stack } from "@chakra-ui/react";

export interface NavLinkItem {
  to: string;
  label: string;
}

interface NavDrawerProps {
  open: boolean;
  onOpenChange: (details: { open: boolean }) => void;
  onClose: () => void;
  links: NavLinkItem[];
}

export const NavDrawer = memo(
  ({ open, onOpenChange, onClose, links }: NavDrawerProps) => {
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
              </Stack>
            </Drawer.Body>
          </Drawer.Content>
        </Drawer.Positioner>
      </Drawer.Root>
    );
  },
);
