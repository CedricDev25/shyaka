import { 
  DrawerBackdrop,
  DrawerBody, 
  DrawerCloseTrigger, 
  DrawerContent, 
  DrawerFooter, 
  DrawerHeader, 
  DrawerRoot, 
  DrawerTitle, 
  DrawerTrigger,
  Button,
  Stack,
  Text,
  Badge,
  Circle,
  Icon,
  Separator
} from '@chakra-ui/react';
import { useFinancials } from '../context/FinancialContext';
import { LuBrainCircuit, LuSparkles, LuHistory } from 'react-icons/lu';
import { useState } from 'react';

export const ContextualAI = () => {
  const { insights, fetchAIAdvice, user } = useFinancials();
  const [loading, setLoading] = useState(false);

  const handleAskAI = async () => {
    setLoading(true);
    await fetchAIAdvice();
    setLoading(false);
  };

  return (
    <DrawerRoot size="md">
      <DrawerBackdrop />
      <DrawerTrigger asChild>
        <Button 
          variant="subtle" 
          colorPalette="teal" 
          rounded="full" 
          gap={2}
          shadow="sm"
        >
          <LuBrainCircuit />
          Ask WealthWizard
        </Button>
      </DrawerTrigger>
      <DrawerContent bg="bg.panel">
        <DrawerHeader borderBottomWidth="1px" pb={4}>
          <Stack direction="row" align="center" gap={3}>
            <Circle size="10" bg="teal.100" color="teal.600">
              <LuSparkles />
            </Circle>
            <Stack gap={0}>
              <DrawerTitle>WealthWizard AI</DrawerTitle>
              <Text fontSize="xs" color="fg.muted">Persona: {user.aiPersonality}</Text>
            </Stack>
          </Stack>
        </DrawerHeader>

        <DrawerBody pt={6}>
          <Stack gap={8}>
            <Button 
              size="lg" 
              colorPalette="teal" 
              onClick={handleAskAI} 
              loading={loading}
              loadingText="Analyzing Ledger..."
              variant="solid"
            >
              Analyze Recent Habits
            </Button>

            <Stack gap={4}>
              <Stack direction="row" align="center" gap={2}>
                <LuHistory />
                <Text fontWeight="bold" fontSize="sm">Insight History</Text>
              </Stack>
              <Separator />
              {insights.length === 0 ? (
                <Text color="fg.muted" textAlign="center" py={10} fontSize="sm">
                  No insights yet. Ask the wizard to analyze your spending.
                </Text>
              ) : (
                <Stack gap={4}>
                  {insights.map((insight) => (
                    <Stack 
                      key={insight.id} 
                      p={4} 
                      bg="bg.muted" 
                      borderRadius="lg" 
                      borderLeft="4px solid" 
                      borderLeftColor={insight.category === 'spending' ? 'orange.400' : 'teal.400'}
                    >
                      <Badge alignSelf="start" variant="subtle" colorPalette={insight.category === 'spending' ? 'orange' : 'teal'}>
                        {insight.category.toUpperCase()}
                      </Badge>
                      <Text fontSize="sm" fontWeight="medium">{insight.advice}</Text>
                      <Text fontSize="2xs" color="fg.subtle">{new Date(insight.timestamp).toLocaleString()}</Text>
                    </Stack>
                  ))}
                </Stack>
              )}
            </Stack>
          </Stack>
        </DrawerBody>

        <DrawerFooter borderTopWidth="1px" py={4}>
          <Button variant="outline" onClick={() => {}} w="full">Close Advisor</Button>
          <DrawerCloseTrigger />
        </DrawerFooter>
      </DrawerContent>
    </DrawerRoot>
  );
};
