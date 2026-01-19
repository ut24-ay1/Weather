// filepath: /c:/Users/utkarsh/Desktop/React mini projet/mini-project-app/src/infoBox.jsx
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import CardActions from '@mui/material/CardActions';
import Button from '@mui/material/Button';
import AcUnitIcon from '@mui/icons-material/AcUnit';
import WbSunnyIcon from '@mui/icons-material/WbSunny';
import ThunderstormIcon from '@mui/icons-material/Thunderstorm';
import "./InfoBox.css";

export default function InfoBox ({info}){
    const INIT_URL = "https://media.istockphoto.com/id/1291765505/photo/environmental-pollution-concept-of-cityscape-in-smoke.webp?a=1&b=1&s=612x612&w=0&k=20&c=S4CVe_2h6Jt7Um469VkYvVU1QvF7g_8pn86Be1VmduY=";
    const Hot_URL = "https://images.unsplash.com/photo-1504370805625-d32c54b16100?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8aG90JTIwd2VhdGhlcnxlbnwwfHwwfHx8MA%3D%3D";
    const cool_URL = "https://images.unsplash.com/photo-1610215868058-f9879ac512c0?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8Y29vbCUyMHdlYXRoZXJ8ZW58MHx8MHx8fDA%3D";
    const Rain_URL = "https://images.unsplash.com/photo-1635823288719-93f2c8ac7f3f?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8cmFpbiUyMHdlYXRoZXJ8ZW58MHx8MHx8fDA%3D";

    return(
        <div className="InfoBox">
           
            <div className='card-pannel'>
            <Card>
                <CardMedia
                    component="img"
                    style={{ height: 200, width: '100%' }}
                    image={info.humidity>80
                        ?Rain_URL:info.temp>15
                        ?Hot_URL
                        :cool_URL
                    }
                    alt="Weather Image"
                />
                <CardContent>
                    <Typography variant="h5" component="div">
                        City: {info.city}{""}
                        {info.humidity>80?(
                            <ThunderstormIcon/>
                        ) : info.temp >15?(
                            <WbSunnyIcon/>
                        
                        ): (
                            <AcUnitIcon/>
                        )
                        
                       
                    }
                    </Typography>
                    <Typography variant="h5" component="div">
                        Weather: {info.weather}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                        Temperature: {info.temp}°C
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                        Feels Like: {info.feelslike}°C
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                        Min Temperature: {info.tempMin}°C
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                        Max Temperature: {info.tempMax}°C
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                        Humidity: {info.humidity}%
                    </Typography>
                </CardContent>
                <CardActions>
                    <Button size="small">Share</Button>
                    <Button size="small">Learn More</Button>
                </CardActions>
            </Card>
            </div>
        </div>
    );
}