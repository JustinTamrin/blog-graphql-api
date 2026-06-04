const totalSum = (numbers: number[]) => {
	return numbers.reduce((acc, curr) => acc + curr, 0);
};

describe('totalSum', () => {
	// Best case
	describe('given valid numbers', () => {
		it('should sum positive numbers', () => {
			expect(totalSum([1, 1])).toBe(2);
			expect(totalSum([1, 2, 3])).toBe(6);
		});

		it('should sum negative numbers', () => {
			expect(totalSum([-1, -2])).toBe(-3);
		});

		it('should sum mixed positive and negative numbers', () => {
			expect(totalSum([-1, 1])).toBe(0);
		});
	});

	describe('given edge cases', () => {
		it('should return 0', () => {
			expect(totalSum([])).toBe(0);
		});
		it('should return the same number if only one number is passed', () => {
			expect(totalSum([10])).toBe(10);
		});

		it('Should handle large number', () =>
			expect(totalSum([Number.MAX_SAFE_INTEGER, 1])).toBe(Number.MAX_SAFE_INTEGER + 1));
	});
});
