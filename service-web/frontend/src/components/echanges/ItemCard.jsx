import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';

/**
 * Petite carte d'article : image, nom et valeur en unités.
 * @param {object} props
 * @param {string} props.titre nom de l'article
 * @param {string} props.src URL de l'image
 * @param {number} props.point valeur de l'article en unités
 * @returns {React.JSX.Element}
 */
export default function ItemCard({titre, src, point}) {
    return (
        <Card sx={{maxWidth: 75, maxHeight: 110}}>
            <CardMedia
                component="img"
                sx={{height: 50}}
                image={src}
                alt={titre}
            />

            <CardContent>
                <Typography gutterBottom component="div" sx={{fontSize: 12}}>
                    {titre}
                </Typography>
                <Typography gutterBottom component="div" sx={{fontSize: 12}}>
                    {point} unités
                </Typography>
            </CardContent>
        </Card>
    );
}
