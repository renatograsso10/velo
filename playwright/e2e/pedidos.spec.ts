import { test, expect } from '@playwright/test'

test('deve consultar um pedido aprovado', async ({ page }) => {
  await page.goto('http://localhost:5173/')

  //Checkpoint 1: Verificar se a página está carregada
  await expect(page.getByTestId('hero-section').getByRole('heading')).toContainText('Velô Sprint')

  //a[href="/lookup"]
  await page.getByRole('link', { name: 'Consultar Pedido' }).click()

  //Checkpoint
  await expect(page.getByRole('heading')).toContainText('Consultar Pedido')

  await page.getByTestId('search-order-id').fill('VLO-2K3JZT');

  await page.getByTestId('search-order-button').click();

  await expect(page.getByTestId('order-result-id')).toBeVisible();
  await expect(page.getByTestId('order-result-id')).toContainText('VLO-2K3JZT');
  
  await expect(page.getByTestId('order-result-status')).toBeVisible();
  await expect(page.getByTestId('order-result-status')).toContainText('APROVADO');})