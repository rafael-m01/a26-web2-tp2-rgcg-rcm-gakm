import * as React from 'react';
import { styled, useTheme } from '@mui/material/styles';
import Box from '@mui/material/Box';
import MuiDrawer from '@mui/material/Drawer';
import MuiAppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import List from '@mui/material/List';
import CssBaseline from '@mui/material/CssBaseline';
import Typography from '@mui/material/Typography';
import Divider from '@mui/material/Divider';
import IconButton from '@mui/material/IconButton';
import MenuIcon from '@mui/icons-material/Menu';
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';

import DashboardIcon from '@mui/icons-material/Dashboard';
import PeopleIcon from '@mui/icons-material/People';
import HistoryIcon from '@mui/icons-material/History';
import SecurityIcon from '@mui/icons-material/Security';
import SettingsIcon from '@mui/icons-material/Settings';
import {useContext, useEffect, useState} from "react";

import DashBoard from "../components/admin/DashBoard.jsx";
import Users from "../components/admin/Users.jsx";
import RulesAndPermissions from "../components/admin/RulesAndPermissions.jsx";
import AuditLog from "../components/admin/AuditLog.jsx";
import {LogStateContext} from "../contexts/LogStateContext.jsx";
import Tooltip from "@mui/material/Tooltip";
import Avatar from "@mui/material/Avatar";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import {getUserConnected, setUserConnected} from "../utils/connection.js";
import Settings from "../components/admin/Settings.jsx";
import {useMediaQuery} from "@mui/material";


const drawerWidth = 240;

const openedMixin = (theme) => ({
    width: drawerWidth,
    transition: theme.transitions.create('width', {
        easing: theme.transitions.easing.sharp,
        duration: theme.transitions.duration.enteringScreen,
    }),
    overflowX: 'hidden',
});

const closedMixin = (theme) => ({
    transition: theme.transitions.create('width', {
        easing: theme.transitions.easing.sharp,
        duration: theme.transitions.duration.leavingScreen,
    }),
    overflowX: 'hidden',
    width: `calc(${theme.spacing(7)} + 1px)`,
    [theme.breakpoints.up('sm')]: {
        width: `calc(${theme.spacing(8)} + 1px)`,
    },
});

const DrawerHeader = styled('div')(({ theme }) => ({
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'flex-end',
    padding: theme.spacing(0, 1),
    // necessary for content to be below app bar
    ...theme.mixins.toolbar,
}));

const AppBar = styled(MuiAppBar, {
})(({ theme }) => ({
    zIndex: theme.zIndex.drawer + 1,
}));

const Drawer = styled(MuiDrawer, { shouldForwardProp: (prop) => prop !== 'open' })(
    ({ theme }) => ({
        width: drawerWidth,
        flexShrink: 0,
        whiteSpace: 'nowrap',
        boxSizing: 'border-box',
        variants: [
            {
                props: ({ open }) => open,
                style: {
                    ...openedMixin(theme),
                    '& .MuiDrawer-paper': openedMixin(theme),
                },
            },
            {
                props: ({ open }) => !open,
                style: {
                    ...closedMixin(theme),
                    '& .MuiDrawer-paper': closedMixin(theme),
                },
            },
        ],
    }),
);



export default function SideBar({users, setUsers, isFetching, erreur}) {
    const theme = useTheme();

    // Source IA
    const mobile = useMediaQuery(theme.breakpoints.down('md'));
    // const [open, setOpen] = React.useState(true);
    const [open, setOpen] = React.useState(!mobile);
    useEffect(() => {
        setOpen(!mobile)
    }, [mobile])

    const [layout, setLayout] = useState("dashboard")

    const settings = ['Logout'];

    const connection = useContext(LogStateContext);

    const handleDrawerOpen = () => {
        setOpen(true);
    };

    const handleDrawerClose = () => {
        setOpen(false);
    };


    const [anchorElUser, setAnchorElUser] = React.useState(null);


    const handleOpenUserMenu = (event) => {
        setAnchorElUser(event.currentTarget);
    };

    const handleCloseUserMenu = () => {
        setAnchorElUser(null);
    };

    const handleSettings = (setting) => {
        currentSetting(setting);
        handleCloseUserMenu();

    }

    const currentSetting = (setting) => {

        switch(setting) {
            case 'Logout':
                connection.setConnection(false);
                setUserConnected(null);
        }
    }


    const menuItems = [
        {
            text: "Tableau de bord",
            key: "dashboard",
            icon: <DashboardIcon />
        },
        {
            text: "Utilisateurs",
            key: "users",
            icon: <PeopleIcon />
        },
        {
            text: "Audit Log",
            key: "auditlog",
            icon: <HistoryIcon />
        },
        {
            text: "Roles & Permissions",
            key: "roles",
            icon: <SecurityIcon />
        },
        {
            text: "Paramètres",
            key: "settings",
            icon: <SettingsIcon />
        }
    ];


    const menu = (
        <>
            <DrawerHeader>
                <IconButton onClick={handleDrawerClose}>
                    {theme.direction === 'rtl' ? <ChevronRightIcon /> : <ChevronLeftIcon />}
                </IconButton>
            </DrawerHeader>
            <Divider />
            <List>
                {menuItems.map((item) => (
                    <ListItem key={item.key} disablePadding sx={{ display: 'block' }}>
                        <ListItemButton
                            onClick={() => {
                                setLayout(item.key)
                                if (mobile) setOpen(false)
                            }}
                            sx={[
                                {
                                    minHeight: 48,
                                    px: 2.5,
                                    backgroundColor: layout === item.key ? 'action.selected' : 'transparent'
                                },
                                open ? { justifyContent: 'initial' } : { justifyContent: 'center' },
                            ]}
                        >
                            <ListItemIcon
                                sx={[
                                    {
                                        minWidth: 0,
                                        justifyContent: 'center',
                                        color: layout === item.key ? 'primary.main' : 'inherit'
                                    },
                                    open ? { mr: 3 } : { mr: 'auto' },
                                ]}
                            >
                                {item.icon}
                            </ListItemIcon>
                            <ListItemText
                                primary={
                                    <Typography sx={{
                                        fontSize: '18px',
                                        fontWeight: 'bold',
                                        color: item.key === layout ? 'primary.main' : 'black'
                                    }}>
                                        {item.text}
                                    </Typography>}
                                sx={[open ? { opacity: 1 } : { opacity: 0 }]}
                            />
                        </ListItemButton>
                    </ListItem>
                ))}
            </List>
        </>
    )
    

    return (
        <Box sx={{ display: 'flex' }}>
            <CssBaseline />
            <AppBar position="fixed" open={open}>
                <Toolbar>
                    <IconButton
                        color="inherit"
                        aria-label="open drawer"
                        onClick={handleDrawerOpen}
                        edge="start"
                        sx={[
                            {
                                marginRight: 5,
                            },
                            open && !mobile && { display: 'none' },
                        ]}
                    >
                        <MenuIcon />
                    </IconButton>
                    <Typography variant="h6" noWrap component="div">
                        N'importe quoi !
                    </Typography>
                    <Typography variant="h7" noWrap component="div" sx={{marginLeft: 'auto'}}>
                        {`Bonjour ${getUserConnected().prenom}!`}
                    </Typography>
                    <Box sx={{ flexGrow: 0, margin: '10px'}}>
                        <Tooltip title="Open settings">
                            <IconButton onClick={handleOpenUserMenu} sx={{ p: 0 }}>
                                <Avatar alt="Remy Sharp" src="/static/images/avatar/2.jpg" />
                            </IconButton>
                        </Tooltip>
                        <Menu
                            sx={{ mt: '45px' }}
                            id="menu-appbar"
                            anchorEl={anchorElUser}
                            anchorOrigin={{
                                vertical: 'top',
                                horizontal: 'right',
                            }}
                            keepMounted
                            transformOrigin={{
                                vertical: 'top',
                                horizontal: 'right',
                            }}
                            open={Boolean(anchorElUser)}
                            onClose={handleCloseUserMenu}
                        >
                            {settings.map((setting) => (
                                <MenuItem key={setting} onClick={() => {handleSettings(setting)}}>
                                    <Typography sx={{ textAlign: 'center' }}>{setting}</Typography>
                                </MenuItem>
                            ))}
                        </Menu>
                    </Box>
                </Toolbar>
            </AppBar>

            {mobile ? (
                <MuiDrawer
                    variant="temporary"
                    open={open}
                    onClose={handleDrawerClose}
                    sx={{ '& .MuiDrawer-paper': { width: drawerWidth } }}
                >
                    {menu}
                </MuiDrawer>
            ) : (
                <Drawer variant="permanent" open={open}>
                    {menu}
                </Drawer>
            )}

            <Box component="main" sx={{ flexGrow: 1, p: 3 }}>
                <DrawerHeader />

                {layout === "dashboard" && <DashBoard />}
                {layout === "users" && <Users users={users}
                                              setUsers={setUsers}
                                              isFetching={isFetching} erreur={erreur}/>}
                {layout === "auditlog" && <AuditLog />}
                {layout === "roles" && <RulesAndPermissions users={users} setUsers={setUsers}/>}
                {layout === "settings" && <Settings />}
            </Box>
        </Box>
    );
}
