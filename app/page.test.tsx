import { expect, test } from 'vitest'
import { render, fireEvent, cleanup } from '@testing-library/react'

import Home from './page'
import React from 'react'

test('Home', async () => {
  const { getByText } = render(<Home />)
  const welcomeElement = getByText(/Welcome to the DMV/i)

  expect(welcomeElement === undefined).toBe(false)
  cleanup()
})

test('Add visitor & Add clerk', async () => {
  const { getByTestId, getByText } = render(<Home />)

  fireEvent.change(getByTestId('reason'), { target: { value: 'Obtain US Drivers License' } })
  fireEvent.click(getByTestId('addvisitor'))
  expect(getByText(/Obtain US Drivers License/i)).toBeTruthy()

  fireEvent.change(getByTestId('name'), { target: { value: 'Reece James' } })
  fireEvent.click(getByTestId('addclerk'))
  expect(getByText(/Open/i)).toBeTruthy()
  expect(getByText(/Number of Visitors helped: 0/i)).toBeTruthy()
  cleanup()
})

test('Assign visitor to open clerk', async () => {
  const { getByTestId, getByText, queryByText } = render(<Home />)

  fireEvent.change(getByTestId('name'), { target: { value: 'Reece James' } })
  fireEvent.click(getByTestId('addclerk'))
  fireEvent.change(getByTestId('reason'), { target: { value: 'Parking Violation' } })
  fireEvent.click(getByTestId('addvisitor'))

  const id = getByText(/Visitor #\d+/).textContent!.match(/\d+/)![0]

  fireEvent.change(getByTestId('assignid'), { target: { value: id } })
  fireEvent.change(getByTestId('assignclerk'), { target: { value: 'Reece James' } })
  fireEvent.click(getByTestId('assign'))

  expect(queryByText(/Parking Violation/i)).toBeNull()
  expect(getByText(new RegExp(`Helping # ${id}`))).toBeTruthy()
  cleanup()
})

test('Busy clerk cannot get assigned another visitor', async () => {
  const { getByTestId, getByText } = render(<Home />)

  fireEvent.change(getByTestId('name'), { target: { value: 'Reece James' } })
  fireEvent.click(getByTestId('addclerk'))

  fireEvent.change(getByTestId('reason'), { target: { value: 'First' } })
  fireEvent.click(getByTestId('addvisitor'))
  const firstId = getByText(/Visitor #\d+/).textContent!.match(/\d+/)![0]
  fireEvent.change(getByTestId('assignid'), { target: { value: firstId } })
  fireEvent.change(getByTestId('assignclerk'), { target: { value: 'Reece James' } })
  fireEvent.click(getByTestId('assign'))

  fireEvent.change(getByTestId('reason'), { target: { value: 'Second' } })
  fireEvent.click(getByTestId('addvisitor'))
  const secondId = getByText(/Visitor #\d+/).textContent!.match(/\d+/)![0]
  fireEvent.change(getByTestId('assignid'), { target: { value: secondId } })
  fireEvent.change(getByTestId('assignclerk'), { target: { value: 'Reece James' } })
  fireEvent.click(getByTestId('assign'))

  // second visitor is still waiting
  expect(getByText(/Second/i)).toBeTruthy()
  cleanup()
})


test('Clear does nothing for a free or unknown clerk', async () => {
  const { getByTestId, getByText } = render(<Home />)

  fireEvent.change(getByTestId('name'), { target: { value: 'Reece James' } })
  fireEvent.click(getByTestId('addclerk'))

  // free clerk
  fireEvent.change(getByTestId('name'), { target: { value: 'Reece James' } })
  fireEvent.click(getByTestId('clear'))
  // unknown clerk
  fireEvent.change(getByTestId('name'), { target: { value: 'No one' } })
  fireEvent.click(getByTestId('clear'))

  expect(getByText(/Number of Visitors helped: 0/i)).toBeTruthy()
  cleanup()
})

test('Remove clerk by name', async () => {
  const { getByTestId, getByText } = render(<Home />)

  fireEvent.change(getByTestId('name'), { target: { value: 'Reece James' } })
  fireEvent.click(getByTestId('addclerk'))
  fireEvent.change(getByTestId('name'), { target: { value: 'Joao Pedro' } })
  fireEvent.click(getByTestId('addclerk'))

  fireEvent.change(getByTestId('name'), { target: { value: 'Reece James' } })
  fireEvent.click(getByTestId('removeclerk'))

  expect(getByText('Joao Pedro:')).toBeTruthy()
  cleanup()
})