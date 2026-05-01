import { Box, Grid, Stack, Text, Progress, Heading, Card, Badge, Flex } from '@chakra-ui/react';
import { useFinancials } from '../context/FinancialContext';

export const GoalCenter = () => {
  const { goals } = useFinancials();

  const getProgressColor = (percent: number) => {
    if (percent < 30) return 'red';
    if (percent < 70) return 'orange';
    return 'teal';
  };

  return (
    <Stack gap={6}>
      <Flex align="center" justify="space-between">
        <Heading size="lg" letterSpacing="tight">Financial Target Modules</Heading>
        <Badge variant="subtle" colorPalette="teal">3 Active Goals</Badge>
      </Flex>
      
      <Grid templateColumns={{ base: '1fr', md: 'repeat(3, 1fr)' }} gap={6}>
        {goals.map((goal) => {
          const percent = (goal.currentAmount / goal.targetAmount) * 100;
          const color = getProgressColor(percent);

          return (
            <Card.Root key={goal.id} variant="elevated" overflow="hidden" shadow="md" border="1px solid" borderColor="border.muted">
              <Card.Body p={6}>
                <Stack gap={4}>
                  <Text fontWeight="bold" fontSize="lg">{goal.name}</Text>
                  
                  <Stack gap={2}>
                    <Flex justify="space-between" fontSize="sm">
                      <Text color="fg.muted">Progress</Text>
                      <Text fontWeight="bold" color={`${color}.600`}>{percent.toFixed(1)}%</Text>
                    </Flex>
                    <Progress.Root colorPalette={color} value={percent} size="lg" borderRadius="full">
                      <Progress.Track bg="bg.emphasized">
                        <Progress.Range />
                      </Progress.Track>
                    </Progress.Root>
                  </Stack>

                  <Grid templateColumns="1fr 1fr" gap={4} pt={2}>
                    <Box>
                      <Text color="fg.muted" fontSize="2xs" textTransform="uppercase" letterSpacing="widest">Saved</Text>
                      <Text fontWeight="bold">${goal.currentAmount.toLocaleString()}</Text>
                    </Box>
                    <Box textAlign="right">
                      <Text color="fg.muted" fontSize="2xs" textTransform="uppercase" letterSpacing="widest">TargetBy</Text>
                      <Text fontWeight="bold">{goal.deadline}</Text>
                    </Box>
                  </Grid>
                </Stack>
              </Card.Body>
            </Card.Root>
          );
        })}
      </Grid>
    </Stack>
  );
};
