import React from 'react';
import { Box, IconButton, Paper, Typography, useTheme, useMediaQuery } from '@mui/material';
import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    Tooltip,
    Legend,
    ResponsiveContainer,
    Area,
    AreaChart,
    CartesianGrid,
    defs,
    linearGradient,
    stop
} from 'recharts';
import MoreVertIcon from '@mui/icons-material/MoreVert';

const data = [
    { month: 'Jan', revenue: 4000, sales: 2400 },
    { month: 'Feb', revenue: 3000, sales: 1398 },
    { month: 'Mar', revenue: 2000, sales: 9800 },
    { month: 'Apr', revenue: 2780, sales: 3908 },
    { month: 'May', revenue: 1890, sales: 4800 },
    { month: 'Jun', revenue: 2390, sales: 3800 },
    { month: 'Jul', revenue: 3490, sales: 4300 },
    { month: 'Aug', revenue: 5000, sales: 4000 },
    { month: 'Sep', revenue: 4700, sales: 4200 },
    { month: 'Oct', revenue: 5200, sales: 4600 },
    { month: 'Nov', revenue: 4800, sales: 4400 },
    { month: 'Dec', revenue: 5300, sales: 4800 },
];

const formatCurrency = (value) => {
    if (value >= 1000000) {
        return `$${(value / 1000000).toFixed(1)}M`;
    } else if (value >= 1000) {
        return `$${(value / 1000).toFixed(1)}K`;
    }
    return `$${value}`;
};

const StatisticsCard = () => {
    const theme = useTheme();
    const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
    const isTablet = useMediaQuery(theme.breakpoints.between('sm', 'md'));

    return (
        <Box sx={{ width: '100%' }}>
            <Paper sx={{ 
                p: { xs: 1.5, sm: 2 },
                mb: { xs: 2, sm: 3 },
                boxShadow: '0px 4px 5px rgba(0, 0, 0, 0.1)', 
                position: 'relative', 
                borderRadius: 2 ,
                
            }}>
                <IconButton
                    aria-label="more-actions"
                    sx={{
                        position: 'absolute',
                        top: { xs: 4, sm: 8 },
                        right: { xs: 4, sm: 8 },
                        color: '#667085'
                    }}
                >
                    <MoreVertIcon fontSize={isMobile ? 'small' : 'medium'} />
                </IconButton>

                <Box sx={{
                    display: 'flex',
                    flexDirection: 'column',
                    mb: { xs: 1, sm: 2 },
                    pr: { xs: 3, sm: 4 }
                }}>
                    <Typography variant="h6" sx={{ 
                        fontSize: { xs: '15px', sm: '18px' }, 
                        fontWeight: 500 
                    }}>
                        Statistics
                    </Typography>
                    <Typography sx={{ 
                        fontSize: { xs: '11px', sm: '14px' }, 
                        fontWeight: 500, 
                        color: '#667085' 
                    }}>
                        Delivery Times
                    </Typography>
                </Box>

                <ResponsiveContainer width="100%" height={isMobile ? 250 : isTablet ? 290 : 295}>
                    <AreaChart data={data} margin={{ 
                        top: isMobile ? -30 : -45, 
                        right: isMobile ? 15 : 30, 
                        left: isMobile ? 10 : 20, 
                        bottom: isMobile ? 10 : 20 
                    }}>
                        <defs>
                            <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="0%" stopColor={theme.palette.primary.main} stopOpacity={0.8} />
                                <stop offset="100%" stopColor={theme.palette.primary.main} stopOpacity={0} />
                            </linearGradient>
                            <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="0%" stopColor="#81C2FF" stopOpacity={0.8} />
                                <stop offset="100%" stopColor="#81C2FF" stopOpacity={0} />
                            </linearGradient>
                        </defs>

                        <CartesianGrid stroke="#eee" strokeDasharray="0 0" vertical={false} />
                        <XAxis
                            dataKey="month"
                            axisLine={false}
                            tickLine={false}
                            tickMargin={isMobile ? 8 : 15}
                            tick={{ fontSize: isMobile ? 11 : 12 }}
                        />
                        <YAxis
                            tickFormatter={formatCurrency}
                            axisLine={false}
                            tickLine={false}
                            tickMargin={isMobile ? 8 : 15}
                            tick={{ fontSize: isMobile ? 11 : 12 }}
                        />
                        <Tooltip />
                        <Legend
                            verticalAlign="top"
                            height={isMobile ? 30 : 36}
                            iconType="circle"
                            iconSize={isMobile ? 8 : 10}
                            wrapperStyle={{
                                paddingBottom: isMobile ? '15px' : '20px'
                            }}
                        />

                        <Area
                            name="Revenue"
                            type="monotone"
                            dataKey="revenue"
                            stroke='#E46A11'
                            strokeWidth={isMobile ? 2 : 3}
                            fill="url(#colorRevenue)"
                        />
                        <Area
                            type="monotone"
                            name="Sales"
                            dataKey="sales"
                            stroke="#0182FC"
                            strokeWidth={isMobile ? 2 : 3}
                            fill="url(#colorSales)"
                        />

                        <Line
                            type="monotone"
                            dataKey="revenue"
                            stroke={theme.palette.primary.main}
                            strokeWidth={isMobile ? 2 : 3}
                            dot={{
                                r: isMobile ? 4 : 6,
                                fill: theme.palette.primary.main,
                                stroke: '#fff',
                                strokeWidth: 2
                            }}
                            activeDot={{
                                r: isMobile ? 6 : 8,
                                fill: theme.palette.primary.main,
                                stroke: '#fff',
                                strokeWidth: 2
                            }}
                        />
                        <Line
                            type="monotone"
                            dataKey="sales"
                            stroke="#0182FC"
                            strokeWidth={isMobile ? 2 : 3}
                            dot={{
                                r: isMobile ? 4 : 6,
                                fill: "#0182FC",
                                stroke: '#fff',
                                strokeWidth: 2
                            }}
                            activeDot={{
                                r: isMobile ? 6 : 8,
                                fill: "#0182FC",
                                stroke: '#fff',
                                strokeWidth: 2
                            }}
                        />
                    </AreaChart>
                </ResponsiveContainer>
            </Paper>
        </Box>
    );
};

export default StatisticsCard;