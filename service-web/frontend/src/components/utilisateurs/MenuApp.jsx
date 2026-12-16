import * as React from 'react';
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import Menu from '@mui/material/Menu';
import MenuIcon from '@mui/icons-material/Menu';
import Container from '@mui/material/Container';
import Avatar from '@mui/material/Avatar';
import Button from '@mui/material/Button';
import Tooltip from '@mui/material/Tooltip';
import MenuItem from '@mui/material/MenuItem';
import AdbIcon from '@mui/icons-material/Adb';
import WishListUser from "./WishListUser.jsx";
import Inventory from "./Inventory.jsx";
import {useContext, useRef, useState} from "react";

import EchangeAffichage from "../echanges/EchangeAffichage.jsx";

import {LogStateContext} from "../../contexts/LogStateContext.jsx";
import {getUserConnected, setUserConnected} from "../../utils/connection.js";
import WishListTab from "./WishListTab.jsx";
import {WishOtherUserContext} from "../../contexts/WishOtherUserContext.jsx";

const pages = ['Inventaire', 'Propositions'];
const settings = ['Logout'];
const options = ['Ma Wish List', 'Chercher des Wishes']


/**
 * Fonction responsable pour la gestion du Menubar
 * @returns {JSX.Element}
 * @constructor
 */
function MenuApp() {
    const [anchorElNav, setAnchorElNav] = React.useState(null);
    const [anchorElUser, setAnchorElUser] = React.useState(null);
    const [anchorElOpt, setAnchorElOpt] = React.useState(null);

    const [currentPage, setCurrentPage] = useState('Inventaire');
    let wishOtherUser = useRef(false)

    const connection = useContext(LogStateContext);

    const handleOpenNavMenu = (event) => {
        setAnchorElNav(event.currentTarget);
    };
    const handleOpenUserMenu = (event) => {
        setAnchorElUser(event.currentTarget);
    };

    const handleOpenOptionMenu = (event) => {
        setAnchorElOpt(event.currentTarget);
    }

    const handleCloseOptionMenu = () => {
        setAnchorElOpt(null);
    };

    const handleCloseNavMenu = () => {
        setAnchorElNav(null);
    };

    const handleCloseUserMenu = () => {
        setAnchorElUser(null);
    };

    const handleSettings = (setting) => {
        currentSetting(setting);
        handleCloseUserMenu();

    }


    const handleWishListOptions = (option) => {
        setCurrentPage(option)
       handleCloseOptionMenu();

    }


    const currentSetting = (setting) => {

        switch(setting) {
            case 'Logout':
                connection.setConnection(false);
                setUserConnected(null);
        }
    }


    const handlePageChange = (page) => {
        setCurrentPage(page);
        handleCloseNavMenu();

    };

    const renderActivePage = () =>
    {
        switch(currentPage) {
            case 'Inventaire':
                return <Inventory />

            case 'Propositions':
                return <EchangeAffichage/>

            case 'Ma Wish List':

                wishOtherUser.current = false
                return <WishListUser/>

            case 'Chercher des Wishes':

                wishOtherUser.current = true
                return <WishListTab/>

            default:
                return <Inventory />
        }

    }
    return (
        <>
            <AppBar position="static">
                <Container maxWidth="xl">
                    <Toolbar disableGutters>
                        <AdbIcon sx={{ display: { xs: 'none', md: 'flex' }, mr: 1 }} />
                        <Typography
                            variant="h6"
                            noWrap
                            component="a"
                            href="#app-bar-with-responsive-menu"
                            sx={{
                                mr: 2,
                                display: { xs: 'none', md: 'flex' },
                                fontFamily: 'monospace',
                                fontWeight: 700,
                                letterSpacing: '.3rem',
                                color: 'inherit',
                                textDecoration: 'none',
                            }}
                        >
                            N'importe Quoi
                        </Typography>

                        <Box sx={{ flexGrow: 1, display: { xs: 'flex', md: 'none' } }}>
                            <IconButton
                                size="large"
                                aria-label="account of current user"
                                aria-controls="menu-appbar"
                                aria-haspopup="true"
                                onClick={handleOpenNavMenu}
                                color="inherit"
                            >
                                <MenuIcon />
                            </IconButton>
                            <Menu
                                id="menu-appbar"
                                anchorEl={anchorElNav}
                                anchorOrigin={{
                                    vertical: 'bottom',
                                    horizontal: 'left',
                                }}
                                keepMounted
                                transformOrigin={{
                                    vertical: 'top',
                                    horizontal: 'left',
                                }}
                                open={Boolean(anchorElNav)}
                                onClose={handleCloseNavMenu}
                                sx={{ display: { xs: 'block', md: 'none' } }}
                            >
                                {pages.map((page) => (
                                    <MenuItem key={page} onClick={() => handlePageChange(page)}>
                                        <Typography sx={{ textAlign: 'center' }}>{page}</Typography>
                                    </MenuItem>
                                ))}
                                {/* En vue étroite, les options de Wish List sont aussi dans ce menu */}
                                {options.map((option) => (
                                    <MenuItem key={option} onClick={() => handlePageChange(option)}>
                                        <Typography sx={{ textAlign: 'center' }}>{option}</Typography>
                                    </MenuItem>
                                ))}
                            </Menu>
                        </Box>
                        <AdbIcon sx={{ display: { xs: 'flex', md: 'none' }, mr: 1 }} />
                        <Typography
                            variant="h5"
                            noWrap
                            component="a"
                            href="#app-bar-with-responsive-menu"
                            sx={{
                                mr: 2,
                                display: { xs: 'flex', md: 'none' },
                                flexGrow: 1,
                                fontFamily: 'monospace',
                                fontWeight: 700,
                                letterSpacing: '.3rem',
                                color: 'inherit',
                                textDecoration: 'none',
                            }}
                        >
                            N'importe Quoi
                        </Typography>
                        <Box sx={{ flexGrow: 1, display: { xs: 'none', md: 'flex' } }}>
                            {pages.map((page) => (
                                <Button
                                    key={page}
                                    onClick={() => {handlePageChange(page)}}
                                    sx={{ my: 2, color: 'white', display: 'block' }}
                                >
                                    {page}
                                </Button>

                            ))}
                            <Tooltip title="Open Wish List Options">
                                <Button onClick={handleOpenOptionMenu} sx={{ my: 2, color: 'white', display: 'block' }}>
                                   Wish List
                                </Button>
                            </Tooltip>
                            <Menu
                                sx={{ mt: '45px' }}
                                id="menu-appbar"
                                anchorEl={anchorElOpt}
                                anchorOrigin={{
                                    vertical: 'top',
                                    horizontal: 'right',
                                }}
                                keepMounted
                                transformOrigin={{
                                    vertical: 'top',
                                    horizontal: 'right',
                                }}
                                open={Boolean(anchorElOpt)}
                                onClose={handleCloseOptionMenu}
                            >
                                {options.map((option) => (
                                    <MenuItem key={option} onClick={() => {handleWishListOptions(option)}}>
                                        <Typography sx={{ textAlign: 'center' }}>{option}</Typography>
                                    </MenuItem>
                                ))}
                            </Menu>
                        </Box>
                        <Typography
                            variant="h8"
                            noWrap
                            component="a"
                            href="#app-bar-with-responsive-menu"
                            sx={{
                                mr: 2,
                                display: { xs: 'none', md: 'flex' },
                                fontFamily: 'monospace',
                                fontWeight: 700,
                                letterSpacing: '.3rem',
                                color: 'inherit',
                                textDecoration: 'none',
                                marginLeft: 'auto'
                                ,
                            }}
                        >
                            {`Bonjour ${getUserConnected().prenom}!`}
                        </Typography>
                        <Box sx={{ flexGrow: 0 }}>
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
                </Container>
            </AppBar>

            <WishOtherUserContext value={wishOtherUser}>
                {renderActivePage()}
            </WishOtherUserContext>



        </>
    );
}
export default MenuApp;
