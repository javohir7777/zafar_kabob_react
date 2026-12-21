import { Box, Button, Container, Stack } from "@mui/material";
import { NavLink } from "react-router-dom";

export function HomeNavbar() {
  const authMember = null;
  return (
    <div className="home-navbar">
      <Container sx={{ mt: "55px", height: "642px" }}>
        <Stack
          sx={{
            height: "50px",
            justifyContent: "space-between",
            alignItems: "center",
          }}
          direction={"row"}
        >
          <Box>
            <NavLink to="/">
              <img
                style={{ width: "125px", height: "40px", objectFit: "contain" }}
                src="/icons/zafar_kabob.svg"
                alt="Zafar Kabob Logo"
              />
            </NavLink>
          </Box>
          <Stack
            direction={"row"}
            sx={{
              justifyContent: "space-between",
              minWidth: "700px",
              alignItems: "center",
            }}
          >
            <Box className={"hover-line"}>
              <NavLink
                to="/"
                className={({ isActive }) =>
                  isActive ? "underline" : undefined
                }
              >
                Home
              </NavLink>
            </Box>
            <Box className={"hover-line"}>
              <NavLink
                to="/products"
                className={({ isActive }) =>
                  isActive ? "underline" : undefined
                }
              >
                Products
              </NavLink>
            </Box>
            {authMember ? (
              <Box className={"hover-line"}>
                <NavLink
                  to="/orders"
                  className={({ isActive }) =>
                    isActive ? "underline" : undefined
                  }
                >
                  Orders
                </NavLink>
              </Box>
            ) : null}
            {authMember ? (
              <Box className={"hover-line"}>
                <NavLink
                  to="/member-page"
                  className={({ isActive }) =>
                    isActive ? "underline" : undefined
                  }
                >
                  My Page
                </NavLink>
              </Box>
            ) : null}
            <Box className={"hover-line"}>
              <NavLink
                to="/help"
                className={({ isActive }) =>
                  isActive ? "underline" : undefined
                }
              >
                Help{" "}
              </NavLink>
            </Box>
            {/* BASKET */}

            {!authMember ? (
              <Box>
                <Button
                  variant="contained"
                  style={{ background: "#3776CC", color: "#f8f8ff" }}
                >
                  Login
                </Button>
              </Box>
            ) : (
              <img />
            )}
          </Stack>
        </Stack>
        <Stack>DETAILS</Stack>
      </Container>
    </div>
  );
}
