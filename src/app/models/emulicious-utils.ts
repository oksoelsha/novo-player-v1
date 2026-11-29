export class EmuliciousUtils {

  static commandLineArguments: any[] = [];

  static getCommandLineArgumentsStructure(): any[] {
    if (this.commandLineArguments.length === 0) {
      const properties = [
        { value: 'MSXBIOS=' },
        { value: 'MSX2BIOS=' },
        { value: 'MSX2SubROM=' },
        { value: 'MSXDOS2ROM=' },
        { value: 'MSXDiskROM=' },
        { value: 'MSXSCCCartridgeEnabled=' },
        { value: 'MSXFMPACROM=' },
        { value: 'MSXModel=0' },
        { value: 'MSXModel=1' },
        { value: 'Scale=' },
        { value: 'System=MSX' }
      ];

      this.commandLineArguments.push([{ value: 'muted' }, []]);
      this.commandLineArguments.push([{ value: 'scale' }, []]);
      this.commandLineArguments.push([{ value: 'link' }, []]);
      this.commandLineArguments.push([{ value: 'linkport' }, []]);
      this.commandLineArguments.push([{ value: 'fullscreen' }, []]);
      this.commandLineArguments.push([{ value: 'set' }, properties]);
      this.commandLineArguments.push([{ value: 'turbo' }, []]);
      this.commandLineArguments.push([{ value: 'throttle' }, []]);
      this.commandLineArguments.push([{ value: 'disassemble' }, []]);
    }
    return this.commandLineArguments;
  }
}
