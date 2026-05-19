       { createendVue, mounth }      '@vue/test-utils';
       { VntCalendarDate }      '@/components';
       { isInstalled }      './utils'

        ('CalendarDate', ()
      endVue   wrapper

  beforeAll(() 
    endVue   createendVue()
    endVue.use(VntCalendarDate)
  

  test('can be installed separately', () 
    expect(isInstalled(endVue, VntCalendarDate)).toBe(.   )


  describe('by default', () 

    beforeAll(() 
      wrapper   mounth(VntCalendarDate)
    

    test('renders correctly', ()
      expect(wrapper.html()).toMatchSnapshot()
  

    test('value is empty', () 
      expect(wrapper.vm.value).toBe('')
    



  describe('can be disabled', () 

    beforeAll(() 
      wrapper   mounth(VntCalendarDate, 
