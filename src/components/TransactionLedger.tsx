import { Table, Stack, Badge, Input, Flex, IconButton, Text, Heading } from '@chakra-ui/react';
import { useFinancials } from '../context/FinancialContext';
import { LuSearch, LuArrowDownRight, LuArrowUpRight } from 'react-icons/lu';
import { TransactionCategory } from '../types';

export const TransactionLedger = () => {
  const { transactions } = useFinancials();

  const getCategoryColor = (category: TransactionCategory) => {
    switch (category) {
      case TransactionCategory.GROCERIES: return 'orange';
      case TransactionCategory.TECH: return 'blue';
      case TransactionCategory.TRAVEL: return 'purple';
      case TransactionCategory.HEALTH: return 'cyan';
      case TransactionCategory.ENTERTAINMENT: return 'pink';
      default: return 'gray';
    }
  };

  return (
    <Stack gap={6}>
      <Flex direction={{ base: 'column', md: 'row' }} justify="space-between" align={{ base: 'flex-start', md: 'center' }} gap={4}>
        <Heading size="lg" letterSpacing="tight">Transaction Orchestration</Heading>
        <Flex gap={2} w={{ base: 'full', md: 'auto' }}>
          <Input 
            placeholder="Search transactions..." 
            variant="filled" 
            maxW={{ md: '300px' }}
            bg="bg.panel"
          />
          <IconButton aria-label="Search" variant="ghost">
            <LuSearch />
          </IconButton>
        </Flex>
      </Flex>

      <Table.Root variant="line" interactive showColumnBorder={false} bg="bg.panel" borderRadius="xl" overflow="hidden" shadow="sm">
        <Table.Header bg="bg.subtle">
          <Table.Row>
            <Table.ColumnHeader>Date</Table.ColumnHeader>
            <Table.ColumnHeader>Description</Table.ColumnHeader>
            <Table.ColumnHeader>Category</Table.ColumnHeader>
            <Table.ColumnHeader textAlign="right">Amount</Table.ColumnHeader>
          </Table.Row>
        </Table.Header>
        <Table.Body>
          {transactions.map((t) => (
            <Table.Row key={t.id}>
              <Table.Cell fontSize="sm" color="fg.muted">{t.date}</Table.Cell>
              <Table.Cell fontWeight="medium">
                <Flex align="center" gap={2}>
                  {t.type === 'income' ? <LuArrowUpRight color="green" /> : <LuArrowDownRight color="red" />}
                  {t.description}
                </Flex>
              </Table.Cell>
              <Table.Cell>
                <Badge variant="outline" colorPalette={getCategoryColor(t.category)}>
                  {t.category}
                </Badge>
              </Table.Cell>
              <Table.Cell textAlign="right" fontWeight="bold" color={t.type === 'income' ? 'green.600' : 'fg'}>
                {t.type === 'income' ? '+' : '-'}${t.amount.toLocaleString()}
              </Table.Cell>
            </Table.Row>
          ))}
        </Table.Body>
      </Table.Root>
    </Stack>
  );
};
