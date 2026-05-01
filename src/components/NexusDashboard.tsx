import { Grid, Stat, Stack, Text, Icon } from '@chakra-ui/react';
import { useFinancials } from '../context/FinancialContext';
import { LuTrendingUp, LuWallet, LuShieldCheck, LuChartPie } from 'react-icons/lu';

export const NexusDashboard = () => {
  const { user, transactions } = useFinancials();

  const monthlySpending = transactions
    .filter(t => t.type === 'expense' && t.date.startsWith('2024-05'))
    .reduce((acc, t) => acc + t.amount, 0);

  const stats = [
    { label: 'Net Worth', value: user.netWorth, icon: LuTrendingUp, color: 'emerald.500' },
    { label: 'Monthly Budget', value: user.monthlyBudget, icon: LuWallet, color: 'blue.500' },
    { label: 'Current Spending', value: monthlySpending, icon: LuChartPie, color: 'orange.500' },
    { label: 'Savings Buffer', value: user.monthlyBudget - monthlySpending, icon: LuShieldCheck, color: 'teal.500' },
  ];

  return (
    <Grid templateColumns={{ base: '1fr', md: 'repeat(2, 1fr)', lg: 'repeat(4, 1fr)' }} gap={6}>
      {stats.map((stat) => (
        <Stat.Root key={stat.label} p={6} bg="bg.panel" borderRadius="xl" shadow="md" border="1px solid" borderColor="border.muted">
          <Stack gap={2}>
            <Icon as={stat.icon} color={stat.color} boxSize={6} />
            <Stat.Label color="fg.muted" fontSize="sm" fontWeight="bold">
              {stat.label}
            </Stat.Label>
            <Stat.ValueText fontSize="2xl" fontWeight="black" letterSpacing="tight">
              ${stat.value.toLocaleString()}
            </Stat.ValueText>
            <Stat.HelpText color="fg.subtle">
              <Stat.UpIndicator />
              Updated recently
            </Stat.HelpText>
          </Stack>
        </Stat.Root>
      ))}
    </Grid>
  );
};
