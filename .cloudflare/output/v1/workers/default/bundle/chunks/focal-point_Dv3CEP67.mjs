globalThis.process ??= {};
globalThis.process.env ??= {};
// node_modules/emdash/dist/media/focal-point.mjs
function isFocalCoordinate(value) {
	return typeof value === "number" && Number.isFinite(value) && value >= 0 && value <= 1;
}
function normalizeFocalPoint(focalX, focalY) {
	if (!isFocalCoordinate(focalX) || !isFocalCoordinate(focalY)) return null;
	return {
		focalX,
		focalY
	};
}
function isValidFocalPointUpdate(input) {
	const hasX = input.focalX !== void 0;
	const hasY = input.focalY !== void 0;
	if (!hasX && !hasY) return true;
	if (!hasX || !hasY) return false;
	if (input.focalX === null || input.focalY === null) return input.focalX === null && input.focalY === null;
	return normalizeFocalPoint(input.focalX, input.focalY) !== null;
}
function focalPointToObjectPosition(focalX, focalY) {
	const point = normalizeFocalPoint(focalX, focalY);
	if (!point) return void 0;
	return `${Math.round(point.focalX * 1e4) / 100}% ${Math.round(point.focalY * 1e4) / 100}%`;
}
export { isValidFocalPointUpdate as n, normalizeFocalPoint as r, focalPointToObjectPosition as t };
